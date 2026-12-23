
const User = require("../models/User");

// Get all registered staff members
const getAllStaff = async (req, res) => {
    try {
        const staff = await User.find({ role: "STAFF" })
            .select("name email role createdAt")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: staff.length,
            staff
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch staff members."
        });
    }
};

module.exports = { getAllStaff };
