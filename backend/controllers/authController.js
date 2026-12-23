
const User = require("../models/User");
const Branch = require("../models/Branch");
const Department = require("../models/Department");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// STAFF Registration
const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            branch,
            department
        } = req.body;

        // Check required fields
        if (!name || !email || !password || !branch || !department) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, password, branch and department."
            });
        }

        // Validate name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid name."
            });
        }

        // Validate email
        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        // Validate password
        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });
        }

        // Check existing user
        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        // Validate branch
        const selectedBranch = await Branch.findById(branch);

        if (!selectedBranch) {
            return res.status(404).json({
                success: false,
                message: "Selected branch not found."
            });
        }

        // Validate department belongs to selected branch
        const selectedDepartment = await Department.findOne({
            _id: department,
            branch: branch
        });

        if (!selectedDepartment) {
            return res.status(400).json({
                success: false,
                message: "Selected department does not belong to this branch."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create staff user
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "STAFF",
            branch: selectedBranch._id,
            department: selectedDepartment._id
        });

        return res.status(201).json({
            success: true,
            message: "Staff registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                branch: user.branch,
                department: user.department
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        // Handle duplicate email
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        // Handle invalid MongoDB ObjectId
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid branch or department ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error during registration."
        });
    }
};

// USER LOGIN
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password."
            });
        }

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password format."
            });
        }

        // Find user
        const normalizedEmail = email.toLowerCase().trim();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Check JWT configuration
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is not configured.");

            return res.status(500).json({
                success: false,
                message: "Authentication service is not configured."
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error during login."
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
