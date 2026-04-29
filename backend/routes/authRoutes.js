const express = require("express");
const { body } = require("express-validator");
const { registerUser, loginUser, refreshToken, logoutUser } = require("../controllers/authController");
const validate = require("../middleware/validateMiddleware");

const router = express.Router();

router.post(
    "/register",
    [
        body("fullName")
            .trim()
            .notEmpty()
            .withMessage("Name is required"),
        body("email")
            .isEmail()
            .normalizeEmail()
            .withMessage("Valid email required"),
        body("password")
            .isLength({ min: 6 })
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
            .withMessage("Password must be at least 6 characters with uppercase, lowercase, and number"),
        validate
    ],
    registerUser
);

router.post(
    "/login",
    [
        body("email")
            .isEmail()
            .normalizeEmail()
            .withMessage("Valid email required"),
        body("password")
            .notEmpty()
            .withMessage("Password required"),
        validate
    ],
    loginUser
);

router.post(
    "/refresh",
    [
        body("refreshToken")
            .notEmpty()
            .withMessage("Refresh token required"),
        validate
    ],
    refreshToken
);

router.post(
    "/logout",
    [
        body("refreshToken")
            .optional()
            .notEmpty()
            .withMessage("Refresh token cannot be empty"),
        validate
    ],
    logoutUser
);

module.exports = router;