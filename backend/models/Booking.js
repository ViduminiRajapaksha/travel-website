const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        tour: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tour",
            required: true
        },
        travelers: {
            type: Number,
            required: true,
            min: 1
        },
        travelDate: {
            type: Date,
            required: true
        },
        totalPrice: {
            type: Number,
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ["unpaid", "paid"],
            default: "unpaid"
        },
        paymentProvider: {
            type: String,
            enum: ["card", "cash"],
            default: null
        },
        paymentReference: {
            type: String,
            default: null
        },
        paymentNotes: {
            type: String,
            default: null
        },
        paidAt: {
            type: Date,
            default: null
        },
        deleteRequestStatus: {
            type: String,
            enum: ["none", "requested"],
            default: "none"
        },
        deleteRequestedAt: {
            type: Date,
            default: null
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled"],
            default: "pending"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
