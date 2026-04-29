const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5
        },
        comment: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        }
    },
    { timestamps: true }
);

const tourSchema = new mongoose.Schema(
    {
        location: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Location",
            required: false
        },
        locations: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Location"
                }
            ],
            default: [],
            validate: {
                validator: (value) => value.length >= 1,
                message: "A tour must have at least 1 location"
            }
        },
        title: {
            type: String,
            required: true
        },
        duration: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        startDate: {
            type: Date,
            required: false
        },
        description: {
            type: String,
            required: true
        },
        includes: {
            type: [String],
            default: []
        },
        excludes: {
            type: [String],
            default: []
        },
        itinerary: {
            type: [String],
            default: []
        },
        rating: {
            type: Number,
            default: 4.9
        },
        numReviews: {
            type: Number,
            default: 0
        },
        reviews: {
            type: [reviewSchema],
            default: []
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Tour", tourSchema);
