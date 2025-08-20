const userModel = require("../models/userModel.js");
const bcrypt = require("bcrypt");
const { tokenEncode } = require("../utility/tokenHelper.js");

exports.register = async (req, res) => {
    try {
        const { name, email, password, phoneNumber } = req.body;

        const newUser = await userModel.create({
            name,
            email,
            password,
            phoneNumber,
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: newUser,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // now lets match the password
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            // now i need to set up the jwt tokens to the cookies
            const token = tokenEncode({ id: user._id, email: user.email });

            const cookieOptions = {
                maxAge: process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000,
                httpOnly: true,
                sameSite: "none",
                secure: true,
            };

            res.cookie("token", token, cookieOptions);

            res.status(200).json({
                success: true,
                message: "Login successful.",
                user: {
                    id: user._id,
                    email: user.email,
                },
            });
        } else {
            res.status(200).json({
                success: false,
                message: "Invalid email or password.",
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            success: true,
            message: "Logout successful.",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.getUser = async (req, res) => {
    try {
        const email = req.headers["email"];

        const matchStage = {
            $match: { email: email },
        };

        const project = {
            $project: { password: 0 },
        };

        const result = await userModel.aggregate([matchStage, project]);

        res.status(200).json({
            success: true,
            message: "User data",
            data: result[0],
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const userId = req.headers.id;

        const { name, email, password, phoneNumber } = req.body;
        let updateData = { name, email, password, phoneNumber };

        if (password) {
            let hashPassword = await bcrypt.hash(password, 10);
            updateData.password = hashPassword;
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            updateData,
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "User updated successfully.",
            data: updatedUser,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};
