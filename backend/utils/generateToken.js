const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const generateToken = (id, role) => {
    const jwtSecret = process.env.JWT_SECRET || "dev-jwt-secret";

    return jwt.sign({ id, role }, jwtSecret, {
        expiresIn: process.env.JWT_EXPIRE || "7d"
    });
};

const generateRefreshToken = () => {
    return crypto.randomBytes(64).toString('hex');
};

const verifyToken = (token) => {
    const jwtSecret = process.env.JWT_SECRET || "dev-jwt-secret";
    
    try {
        return jwt.verify(token, jwtSecret);
    } catch (error) {
        throw new Error('Invalid token');
    }
};

module.exports = {
    generateToken,
    generateRefreshToken,
    verifyToken
};
