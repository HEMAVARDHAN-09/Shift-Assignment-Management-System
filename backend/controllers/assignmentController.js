
const Assignment = require("../models/Assignment");
const Shift = require("../models/Shift");
const User = require("../models/User");

// Manager assigns a shift to a staff member
const assignShift = async (req, res) => {
    try {
        const { staffId, shiftId } = req.body;

        if (!staffId || !shiftId) {
            return res.status(400).json({
                success: false,
                message: "Staff ID and Shift ID are required."
            });
        }

        // Check whether the staff member exists
        const staff = await User.findOne({
            _id: staffId,
            role: "STAFF"
        });

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff member not found."
            });
        }

        // Check whether the shift exists
        const shift = await Shift.findById(shiftId);

        if (!shift) {
            return res.status(404).json({
                success: false,
                message: "Shift not found."
            });
        }

        const startAt = shift.startAt;
        const endAt = shift.endAt;

        // Check for overlapping active assignments
        const overlappingAssignment = await Assignment.findOne({
            staff: staffId,
            status: "ASSIGNED",
            startAt: { $lt: endAt },
            endAt: { $gt: startAt }
        });

        if (overlappingAssignment) {
            return res.status(409).json({
                success: false,
                message: "Shift conflict! This staff member already has an overlapping assignment."
            });
        }

        // Create assignment
        const assignment = await Assignment.create({
            staff: staffId,
            shift: shiftId,
            assignedBy: req.user._id,
            startAt,
            endAt
        });

        const populatedAssignment = await Assignment.findById(
            assignment._id
        )
            .populate("staff", "name email")
            .populate("shift", "title description startAt endAt")
            .populate("assignedBy", "name email");

        return res.status(201).json({
            success: true,
            message: "Shift assigned successfully.",
            assignment: populatedAssignment
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Staff views their own assignments
const getMyAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({
            staff: req.user._id,
            status: "ASSIGNED"
        })
            .populate("shift", "title description startAt endAt")
            .sort({ startAt: 1 });

        return res.status(200).json({
            success: true,
            count: assignments.length,
            assignments
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Manager views all assignments
const getAllAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find()
            .populate("staff", "name email")
            .populate("shift", "title description startAt endAt")
            .populate("assignedBy", "name email")
            .sort({ startAt: 1 });

        return res.status(200).json({
            success: true,
            count: assignments.length,
            assignments
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    assignShift,
    getMyAssignments,
    getAllAssignments
};
