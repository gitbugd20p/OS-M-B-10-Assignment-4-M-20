const jwt = require("jsonwebtoken");

exports.tokenEncode = ({ id, email }) => {
    const payload = { id, email };
    const JWT_SECRET = process.env.JWT_SECRET;
    const expireTime = {
        expiresIn: process.env.JWT_EXPIRE || "7d",
    };
    const token = jwt.sign(payload, JWT_SECRET, expireTime);
    return token;
};

exports.tokenDecode = (token) => {
    try {
        const JWT_SECRET = process.env.JWT_SECRET;
        const decoded = jwt.verify(token, JWT_SECRET);
        return decoded;
    } catch (error) {
        return null;
    }
};
