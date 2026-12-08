
const Shift = require("../models/Shift");

// Manager creates a new shift
const createShift = async (req, res) => {
    try {
        const { title, description, startAt, endAt } = req.body;

        if (!title || !startAt || !endAt) {
            return res.status(400).json({
                success: false,
                message: "Title, start time and end time are required."
            });
        }

        const startDate = new Date(startAt);
        const endDate = new Date(endAt);

        if (
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime()) ||
            endDate <= startDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid dates. End time must be after start time."
            });
        }

        const shift = await Shift.create({
            title,
            description,
            startAt: startDate,
            endAt: endDate,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Shift created successfully.",
            shift
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Manager views all shifts
const getAllShifts = async (req, res) => {
    try {
        const shifts = await Shift.find()
            .populate("createdBy", "name email")
            .sort({ startAt: 1 });

        return res.status(200).json({
            success: true,
            count: shifts.length,
            shifts
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createShift,
    getAllShifts
};
