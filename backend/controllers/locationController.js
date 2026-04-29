const Location = require("../models/Location");
const { normalizeLocationPayload } = require("../utils/normalizePayload");

const serializeLocation = (location) => ({
    ...location,
    featured: typeof location.featured === "boolean" ? location.featured : false,
    rating: typeof location.rating === "number" ? location.rating : 4.8
});

const getLocations = async (req, res) => {
    const { search, category, minPrice, maxPrice, sort = "newest" } = req.query;

    const query = {};

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { city: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } }
        ];
    }

    if (category) {
        query.category = category;
    }

    if (minPrice || maxPrice) {
        query.priceFrom = {};

        if (minPrice) {
            query.priceFrom.$gte = Number(minPrice);
        }

        if (maxPrice) {
            query.priceFrom.$lte = Number(maxPrice);
        }
    }

    const sortMap = {
        newest: { createdAt: -1 },
        priceAsc: { priceFrom: 1 },
        priceDesc: { priceFrom: -1 },
        title: { title: 1 }
    };

    const locations = await Location.find(query)
        .sort(sortMap[sort] || sortMap.newest)
        .lean();

    res.json(locations.map(serializeLocation));
};

const getLocationById = async (req, res) => {
    const location = await Location.findById(req.params.id).lean();
    if (!location) {
        return res.status(404).json({ message: "Location not found" });
    }
    res.json(serializeLocation(location));
};

const createLocation = async (req, res) => {
    const location = await Location.create(normalizeLocationPayload(req.body));
    res.status(201).json(serializeLocation(location.toObject()));
};

const updateLocation = async (req, res) => {
    const updated = await Location.findByIdAndUpdate(req.params.id, normalizeLocationPayload(req.body), {
        new: true
    });
    res.json(serializeLocation(updated.toObject()));
};

const deleteLocation = async (req, res) => {
    await Location.findByIdAndDelete(req.params.id);
    res.json({ message: "Location deleted" });
};

module.exports = {
    getLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation
};
