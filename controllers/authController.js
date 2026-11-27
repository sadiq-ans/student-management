const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const registerController = async (req, res) => {
    try {
        const { name, email, password, role = "student" } = req.body;

        const existUser = await User.findOne({ email });

        if (existUser) {
            return res.status(400).json({
                message: "User already registered",
                data: null,
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: passwordHash,
            role,
        });

        return res.status(201).json({
            message: "User created",
            data: {
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error",
            data: null,
        });
    }
};

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found",
                data: null,
            });
        }

        const checkPass = await bcrypt.compare(password, user.password);

        if (!checkPass) {
            return res.status(400).json({
                message: "Invalid email or password",
                data: null,
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        return res.status(200).json({
            message: "User Login",
            token,
            data: {
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error",
            data: null,
        });
    }
};

module.exports = {
    registerController,
    loginController,
};