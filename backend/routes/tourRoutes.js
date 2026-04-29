const express = require("express");
const { body } = require("express-validator");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const validate = require("../middleware/validateMiddleware");
const {
    getTours,
    getTourById,
    createTour,
    updateTour,
    deleteTour,
    addTourReview
} = require("../controllers/tourController");

const router = express.Router();

router.get("/", getTours);
router.get("/:id", getTourById);
router.post(
    "/:id/reviews",
    protect,
    [
        body("rating")
            .isInt({ min: 1, max: 5 })
            .withMessage("Rating must be between 1 and 5"),
        body("comment")
            .trim()
            .isLength({ min: 10, max: 500 })
            .withMessage("Review must be between 10 and 500 characters"),
        validate
    ],
    addTourReview
);
router.post("/", protect, adminOnly, createTour);
router.put("/:id", protect, adminOnly, updateTour);
router.delete("/:id", protect, adminOnly, deleteTour);

module.exports = router;
