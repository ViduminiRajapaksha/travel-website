const express = require("express");
const { body } = require("express-validator");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const validate = require("../middleware/validateMiddleware");
const {
    getProfile,
    updateProfile,
    updatePassword,
    getAllUsers,
    deleteUser,
    updateUserRole
} = require("../controllers/userController");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put(
    "/profile/password",
    protect,
    [
        body("currentPassword")
            .notEmpty()
            .withMessage("Current password is required"),
        body("newPassword")
            .isLength({ min: 6 })
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
            .withMessage("New password must be at least 6 characters with uppercase, lowercase, and number"),
        validate
    ],
    updatePassword
);

router.get("/", protect, adminOnly, getAllUsers);
router.put(
    "/:id/role",
    protect,
    adminOnly,
    [
        body("role")
            .isIn(["user", "admin"])
            .withMessage("Role must be user or admin"),
        validate
    ],
    updateUserRole
);
router.delete("/:id", protect, adminOnly, deleteUser);

module.exports = router;
