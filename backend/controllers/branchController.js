
const Branch = require("../models/Branch");
const Department = require("../models/Department");

// Get all branches
const getAllBranches = async (req, res) => {
    try {
        const branches = await Branch.find().sort({ name: 1 });

        res.status(200).json({
            success: true,
            count: branches.length,
            branches
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch branches.",
            error: error.message
        });
    }
};

// Get departments belonging to a branch
const getDepartmentsByBranch = async (req, res) => {
    try {
        const { branchId } = req.params;

        const branch = await Branch.findById(branchId);

        if (!branch) {
            return res.status(404).json({
                success: false,
                message: "Branch not found."
            });
        }

        const departments = await Department.find({
            branch: branchId
        }).sort({ name: 1 });

        res.status(200).json({
            success: true,
            count: departments.length,
            departments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch departments.",
            error: error.message
        });
    }
};

module.exports = {
    getAllBranches,
    getDepartmentsByBranch
};
