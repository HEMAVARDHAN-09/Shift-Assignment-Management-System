
const Shift = require("../models/Shift");
const Assignment = require("../models/Assignment");
const Branch = require("../models/Branch");
const Department = require("../models/Department");

// Create a new shift
const createShift = async (req, res) => {
    try {
        const {
            title,
            description,
            startAt,
            endAt,
            branch: branchId,
            department: departmentId
        } = req.body;

        if (!title || !startAt || !endAt) {
            return res.status(400).json({
                success: false,
                message: "Title, start time and end time are required."
            });
        }

        const start = new Date(startAt);
        const end = new Date(endAt);

        if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid shift dates. End time must be after start time."
            });
        }

        // Use selected branch/department or manager's assigned branch/department
        const selectedBranchId = branchId || req.user.branch;
        const selectedDepartmentId = departmentId || req.user.department;

        if (!selectedBranchId || !selectedDepartmentId) {
            return res.status(400).json({
                success: false,
                message: "Please select a branch and department."
            });
        }

        const branch = await Branch.findById(selectedBranchId);

        if (!branch) {
            return res.status(404).json({
                success: false,
                message: "Branch not found."
            });
        }

        const department = await Department.findOne({
            _id: selectedDepartmentId,
            branch: branch._id
        });

        if (!department) {
            return res.status(400).json({
                success: false,
                message: "Selected department does not belong to the selected branch."
            });
        }

        const shift = await Shift.create({
            title,
            description,
            startAt: start,
            endAt: end,
            createdBy: req.user._id,
            branch: branch._id,
            department: department._id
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

// Get all shifts
const getAllShifts = async (req, res) => {
    try {
        const shifts = await Shift.find()
            .populate("createdBy", "name email")
            .populate("branch", "name city branchCode")
            .populate("department", "name departmentCode")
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

// Update a shift
const updateShift = async (req, res) => {
    try {
        const { title, description, startAt, endAt } = req.body;

        const shift = await Shift.findById(req.params.id);

        if (!shift) {
            return res.status(404).json({
                success: false,
                message: "Shift not found."
            });
        }

        const existingAssignment = await Assignment.findOne({
            shift: shift._id
        });

        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: "This shift has assignment records and cannot be edited."
            });
        }

        const newStart = startAt ? new Date(startAt) : shift.startAt;
        const newEnd = endAt ? new Date(endAt) : shift.endAt;

        if (
            isNaN(newStart.getTime()) ||
            isNaN(newEnd.getTime()) ||
            newEnd <= newStart
        ) {
            return res.status(400).json({
                success: false,
                message: "End time must be after start time. Please provide valid dates."
            });
        }

        if (title !== undefined) shift.title = title;
        if (description !== undefined) shift.description = description;

        shift.startAt = newStart;
        shift.endAt = newEnd;

        await shift.save();

        return res.status(200).json({
            success: true,
            message: "Shift updated successfully.",
            shift
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a shift
const deleteShift = async (req, res) => {
    try {
        const shift = await Shift.findById(req.params.id);

        if (!shift) {
            return res.status(404).json({
                success: false,
                message: "Shift not found."
            });
        }

        const existingAssignment = await Assignment.findOne({
            shift: shift._id
        });

        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: "This shift has assignment records and cannot be deleted."
            });
        }

        await Shift.findByIdAndDelete(shift._id);

        return res.status(200).json({
            success: true,
            message: "Shift deleted successfully."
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
    getAllShifts,
    updateShift,
    deleteShift
};
