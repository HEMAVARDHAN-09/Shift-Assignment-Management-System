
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

        // Find staff member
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

        // Find shift
        const shift = await Shift.findById(shiftId);

        if (!shift) {
            return res.status(404).json({
                success: false,
                message: "Shift not found."
            });
        }

        // Validate branch
        if (!staff.branch || !shift.branch) {
            return res.status(400).json({
                success: false,
                message: "Staff member and shift must have a branch assigned."
            });
        }

        if (staff.branch.toString() !== shift.branch.toString()) {
            return res.status(400).json({
                success: false,
                message: "Staff member and shift must belong to the same branch."
            });
        }

        // Validate department
        if (
            !staff.department ||
            !shift.department ||
            staff.department.toString() !== shift.department.toString()
        ) {
            return res.status(400).json({
                success: false,
                message: "Staff member and shift must belong to the same department."
            });
        }

        // Check overlapping active assignments
        const overlappingAssignment = await Assignment.findOne({
            staff: staffId,
            status: "ASSIGNED",
            startAt: { $lt: shift.endAt },
            endAt: { $gt: shift.startAt }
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
            branch: staff.branch,
            department: staff.department,
            startAt: shift.startAt,
            endAt: shift.endAt
        });

        // Populate assignment details
        const populatedAssignment = await Assignment.findById(assignment._id)
            .populate({
                path: "staff",
                select: "name email branch department",
                populate: [
                    { path: "branch", select: "name city branchCode" },
                    { path: "department", select: "name departmentCode" }
                ]
            })
            .populate({
                path: "shift",
                select: "title description startAt endAt branch department",
                populate: [
                    { path: "branch", select: "name city branchCode" },
                    { path: "department", select: "name departmentCode" }
                ]
            })
            .populate("assignedBy", "name email")
            .populate("branch", "name city branchCode")
            .populate("department", "name departmentCode");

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


// Staff views their own active assignments
const getMyAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({
            staff: req.user._id,
            status: "ASSIGNED"
        })
            .populate({
                path: "shift",
                select: "title description startAt endAt branch department",
                populate: [
                    { path: "branch", select: "name city branchCode" },
                    { path: "department", select: "name departmentCode" }
                ]
            })
            .populate("branch", "name city branchCode")
            .populate("department", "name departmentCode")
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
            .populate({
                path: "staff",
                select: "name email branch department",
                populate: [
                    { path: "branch", select: "name city branchCode" },
                    { path: "department", select: "name departmentCode" }
                ]
            })
            .populate({
                path: "shift",
                select: "title description startAt endAt branch department",
                populate: [
                    { path: "branch", select: "name city branchCode" },
                    { path: "department", select: "name departmentCode" }
                ]
            })
            .populate("assignedBy", "name email")
            .populate("branch", "name city branchCode")
            .populate("department", "name departmentCode")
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


// Manager cancels an assignment
const cancelAssignment = async (req, res) => {
    try {
        const { id } = req.params;

        const assignment = await Assignment.findById(id);

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Assignment not found."
            });
        }

        if (assignment.status === "CANCELLED") {
            return res.status(400).json({
                success: false,
                message: "Assignment is already cancelled."
            });
        }

        assignment.status = "CANCELLED";
        await assignment.save();

        return res.status(200).json({
            success: true,
            message: "Assignment cancelled successfully.",
            assignment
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
    getAllAssignments,
    cancelAssignment
};
