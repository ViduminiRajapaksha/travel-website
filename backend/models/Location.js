const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        country: {
            type: String,
            required: true,
            trim: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        image: {
            type: String,
            required: true
        },
        priceFrom: {
            type: Number,
            required: true
        },
        category: {
            type: String,
            enum: ["beach", "mountain", "city", "adventure", "culture"],
            default: "city"
        },
        featured: {
            type: Boolean,
            default: false
        },
        rating: {
            type: Number,
            default: 4.8
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Location", locationSchema);
