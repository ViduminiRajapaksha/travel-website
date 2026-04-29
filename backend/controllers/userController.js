const bcrypt = require("bcryptjs");
const User = require("../models/User");

const getProfile = async (req, res) => {
    res.json(req.user);
};

const updateProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.fullName || user.name;
    user.email = req.body.email?.trim()?.toLowerCase() || user.email;
    user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
    user.country = req.body.country || user.country;

    const updatedUser = await user.save();

    res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phoneNumber: updatedUser.phoneNumber,
        country: updatedUser.country,
        role: updatedUser.role
    });
};

const updatePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const passwordMatches = await bcrypt.compare(currentPassword, user.password);

    if (!passwordMatches) {
        return res.status(400).json({ message: "Current password is incorrect" });
    }

    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS, 10) || 12;
    user.password = await bcrypt.hash(newPassword, saltRounds);
    await user.save();

    res.json({ message: "Password updated successfully" });
};

const getAllUsers = async (req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
};

const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
};

const updateUserRole = async (req, res) => {
    const { role } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.role = role || user.role;

    const updatedUser = await user.save();

    res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
    });
};

module.exports = {
    getProfile,
    updateProfile,
    updatePassword,
    getAllUsers,
    deleteUser,
    updateUserRole
};
