const { tokenDecode } = require("../utility/tokenHelper.js");

exports.authVerification = (req, res, next) => {
    const token = req.cookies.token;
    const decoded = tokenDecode(token);

    if (decoded === null) {
        return res.status(401).json({
            success: false,
            message: "Login First",
        });
    } else {
        req.headers.id = decoded.id;
        req.headers.email = decoded.email;
        next();
    }
};
