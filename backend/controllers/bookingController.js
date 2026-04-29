const Booking = require("../models/Booking");
const Tour = require("../models/Tour");

const toUtcDateOnly = (value) => {
    if (!value || typeof value !== "string") {
        return null;
    }

    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const getDateKey = (value) => {
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
};

const todayUtc = () => {
    const today = new Date();
    return new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
};

const validateBookingRequest = async ({ tourId, travelers, travelDate }) => {
    const tour = await Tour.findById(tourId);
    if (!tour) {
        const error = new Error("Tour not found");
        error.statusCode = 404;
        throw error;
    }

    const travelerCount = Number(travelers);
    if (!Number.isInteger(travelerCount) || travelerCount < 1) {
        const error = new Error("Travelers must be at least 1");
        error.statusCode = 400;
        throw error;
    }

    const normalizedTravelDate = toUtcDateOnly(travelDate);
    if (!normalizedTravelDate) {
        const error = new Error("Please select a valid travel date");
        error.statusCode = 400;
        throw error;
    }

    if (normalizedTravelDate < todayUtc()) {
        const error = new Error("Travel date cannot be in the past");
        error.statusCode = 400;
        throw error;
    }

    if (tour.startDate && getDateKey(tour.startDate) !== getDateKey(normalizedTravelDate)) {
        const error = new Error("This tour is only available on its scheduled start date");
        error.statusCode = 400;
        throw error;
    }

    return {
        tour,
        travelerCount,
        normalizedTravelDate
    };
};

const createBooking = async (req, res) => {
    const { tourId, travelers, travelDate } = req.body;

    const { tour, travelerCount, normalizedTravelDate } = await validateBookingRequest({
        tourId,
        travelers,
        travelDate
    });

    const booking = await Booking.create({
        user: req.user._id,
        tour: tourId,
        travelers: travelerCount,
        travelDate: normalizedTravelDate,
        totalPrice: travelerCount * tour.price,
        status: "pending",
        paymentStatus: "unpaid"
    });

    const populatedBooking = await Booking.findById(booking._id).populate({
        path: "tour",
        populate: [{ path: "locations" }, { path: "location" }]
    });

    res.status(201).json(populatedBooking);
};

const payForBooking = async (req, res) => {
    const { method, reference, notes } = req.body;

    const booking = await Booking.findById(req.params.id).populate({
        path: "tour",
        populate: [{ path: "locations" }, { path: "location" }]
    });

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Not authorized to pay for this booking" });
    }

    if (booking.status === "cancelled") {
        return res.status(400).json({ message: "Cancelled bookings cannot be paid" });
    }

    if (booking.paymentStatus === "paid") {
        return res.status(400).json({ message: "This booking has already been paid" });
    }

    if (!["card", "cash"].includes(method)) {
        return res.status(400).json({ message: "Please choose a valid payment method" });
    }

    booking.paymentProvider = method;
    booking.paymentReference = reference?.trim() || null;
    booking.paymentNotes = notes?.trim() || null;
    booking.paymentStatus = method === "card" ? "paid" : "unpaid";
    booking.status = booking.status === "cancelled" ? "cancelled" : "pending";
    booking.paidAt = method === "card" ? new Date() : null;
    await booking.save();

    res.json(booking);
};

const requestBookingDeletion = async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Not authorized to delete this booking" });
    }

    if (booking.deleteRequestStatus === "requested") {
        return res.status(400).json({ message: "Deletion has already been requested for this booking" });
    }

    booking.deleteRequestStatus = "requested";
    booking.deleteRequestedAt = new Date();
    await booking.save();

    res.json({ message: "Deletion request submitted" });
};

const reviewBookingDeletion = async (req, res) => {
    const { decision } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.deleteRequestStatus !== "requested") {
        return res.status(400).json({ message: "This booking does not have a pending deletion request" });
    }

    if (decision === "approve") {
        await Booking.findByIdAndDelete(req.params.id);
        return res.json({ message: "Booking deleted successfully" });
    }

    if (decision === "reject") {
        booking.deleteRequestStatus = "none";
        booking.deleteRequestedAt = null;
        await booking.save();
        return res.json({ message: "Deletion request rejected" });
    }

    return res.status(400).json({ message: "Please provide a valid deletion decision" });
};

const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id })
        .populate({
            path: "tour",
            populate: [{ path: "locations" }, { path: "location" }]
        })
        .sort({ createdAt: -1 });

    res.json(bookings);
};

const getAllBookings = async (req, res) => {
    const bookings = await Booking.find()
        .populate("user", "name email")
        .populate({
            path: "tour",
            populate: [{ path: "locations" }, { path: "location" }]
        })
        .sort({ createdAt: -1 });

    res.json(bookings);
};

const updateBookingStatus = async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    if (req.body.status === "confirmed") {
        const canConfirm =
            (booking.paymentProvider === "card" && booking.paymentStatus === "paid") ||
            booking.paymentProvider === "cash";

        if (!canConfirm) {
            return res.status(400).json({
                message: "Admin can confirm only paid card bookings or pay-at-hotel cash bookings"
            });
        }
    }

    booking.status = req.body.status || booking.status;
    await booking.save();

    res.json(booking);
};

module.exports = {
    createBooking,
    payForBooking,
    requestBookingDeletion,
    reviewBookingDeletion,
    getMyBookings,
    getAllBookings,
    updateBookingStatus
};
