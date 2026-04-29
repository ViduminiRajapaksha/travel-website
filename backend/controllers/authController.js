const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generateToken, generateRefreshToken } = require("../utils/generateToken");

const registerUser = async (req, res) => {
    try {
        const { fullName, password, phoneNumber, country } = req.body;
        const email = req.body.email.trim().toLowerCase();

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const refreshToken = generateRefreshToken();

        const user = await User.create({
            name: fullName,
            email,
            password: hashedPassword,
            phoneNumber: phoneNumber || null,
            country: country || null,
            refreshToken,
            emailVerified: false
        });

        const token = generateToken(user._id, user.role);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            country: user.country,
            role: user.role,
            emailVerified: user.emailVerified,
            token,
            refreshToken
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: "Server error during registration" });
    }
};

const loginUser = async (req, res) => {
    try {
        const { password } = req.body;
        const email = req.body.email.trim().toLowerCase();

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        user.lastLogin = new Date();
        await user.save();

        const token = generateToken(user._id, user.role);
        const refreshToken = generateRefreshToken();
        
        user.refreshToken = refreshToken;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            emailVerified: user.emailVerified,
            lastLogin: user.lastLogin,
            token,
            refreshToken
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: "Server error during login" });
    }
};

const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ message: "Refresh token required" });
        }

        const user = await User.findOne({ refreshToken });
        if (!user) {
            return res.status(401).json({ message: "Invalid refresh token" });
        }

        const token = generateToken(user._id, user.role);
        const newRefreshToken = generateRefreshToken();
        
        user.refreshToken = newRefreshToken;
        await user.save();

        res.json({
            token,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        console.error('Token refresh error:', error);
        res.status(500).json({ message: "Server error during token refresh" });
    }
};

const logoutUser = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        
        if (refreshToken) {
            await User.findOneAndUpdate(
                { refreshToken },
                { refreshToken: null }
            );
        }

        res.json({ message: "Logged out successfully" });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ message: "Server error during logout" });
    }
};

module.exports = {
    registerUser,
    loginUser,
    refreshToken,
    logoutUser
};
