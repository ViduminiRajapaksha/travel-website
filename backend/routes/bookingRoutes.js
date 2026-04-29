const express = require("express");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const {
    createBooking,
    payForBooking,
    requestBookingDeletion,
    reviewBookingDeletion,
    getMyBookings,
    getAllBookings,
    updateBookingStatus
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/", protect, createBooking);
router.put("/:id/pay", protect, payForBooking);
router.put("/:id/request-delete", protect, requestBookingDeletion);
router.get("/my", protect, getMyBookings);
router.get("/", protect, adminOnly, getAllBookings);
router.put("/:id/delete-request", protect, adminOnly, reviewBookingDeletion);
router.put("/:id", protect, adminOnly, updateBookingStatus);

module.exports = router;
