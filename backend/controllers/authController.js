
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

        if (!name || !email || !password || !branch || !department) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, password, branch and department."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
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

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: "STAFF",
            branch: selectedBranch._id,
            department: selectedDepartment._id
        });

        res.status(201).json({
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
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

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

        res.status(200).json({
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
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
