const Tour = require("../models/Tour");
const { normalizeTourPayload } = require("../utils/normalizePayload");

const getTourLocations = (tour) => {
    if (Array.isArray(tour.locations) && tour.locations.length) {
        return tour.locations.filter(Boolean);
    }

    return tour.location ? [tour.location] : [];
};

const serializeTour = (tour) => {
    const locations = getTourLocations(tour);

    return {
        ...tour,
        locations,
        primaryLocation: locations[0] || null
    };
};

const getTours = async (req, res) => {
    const { search, location, minPrice, maxPrice, duration, sort = "newest" } = req.query;

    const query = {};

    if (search) {
        query.title = { $regex: search, $options: "i" };
    }

    if (duration) {
        query.duration = { $regex: duration, $options: "i" };
    }

    if (minPrice || maxPrice) {
        query.price = {};

        if (minPrice) {
            query.price.$gte = Number(minPrice);
        }

        if (maxPrice) {
            query.price.$lte = Number(maxPrice);
        }
    }

    const sortMap = {
        newest: { createdAt: -1 },
        priceAsc: { price: 1 },
        priceDesc: { price: -1 }
    };

    let tours = await Tour.find(query)
        .populate("locations")
        .populate("location")
        .sort(sortMap[sort] || sortMap.newest)
        .lean();

    tours = tours.map(serializeTour);

    if (location) {
        tours = tours.filter((tour) =>
            tour.locations.some((item) =>
                item.title?.toLowerCase().includes(location.toLowerCase())
            )
        );
    }

    res.json(tours);
};

const getTourById = async (req, res) => {
    const tour = await Tour.findById(req.params.id)
        .populate("locations")
        .populate("location")
        .populate("reviews.user", "name");
    if (!tour) {
        return res.status(404).json({ message: "Tour not found" });
    }
    res.json(serializeTour(tour.toObject()));
};

const createTour = async (req, res) => {
    const tour = await Tour.create(normalizeTourPayload(req.body));
    const populatedTour = await Tour.findById(tour._id).populate("locations").populate("location");
    res.status(201).json(serializeTour(populatedTour.toObject()));
};

const updateTour = async (req, res) => {
    const updated = await Tour.findByIdAndUpdate(req.params.id, normalizeTourPayload(req.body), {
        new: true
    })
        .populate("locations")
        .populate("location");
    res.json(serializeTour(updated.toObject()));
};

const deleteTour = async (req, res) => {
    await Tour.findByIdAndDelete(req.params.id);
    res.json({ message: "Tour deleted" });
};

const addTourReview = async (req, res) => {
    const { rating, comment } = req.body;

    const tour = await Tour.findById(req.params.id);

    if (!tour) {
        return res.status(404).json({ message: "Tour not found" });
    }

    const alreadyReviewed = tour.reviews.some(
        (review) => review.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
        return res.status(400).json({ message: "You have already reviewed this tour" });
    }

    tour.reviews.push({
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment
    });

    tour.numReviews = tour.reviews.length;
    tour.rating = Number(
        (
            tour.reviews.reduce((total, review) => total + review.rating, 0) /
            tour.reviews.length
        ).toFixed(1)
    );

    await tour.save();

    const populatedTour = await Tour.findById(tour._id)
        .populate("locations")
        .populate("location")
        .populate("reviews.user", "name");

    res.status(201).json(serializeTour(populatedTour.toObject()));
};

module.exports = {
    getTours,
    getTourById,
    createTour,
    updateTour,
    deleteTour,
    addTourReview
};
