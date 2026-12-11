
const express = require("express");
const router = express.Router();

const {
    getAllBranches,
    getDepartmentsByBranch
} = require("../controllers/branchController");

// Get all branches
router.get("/", getAllBranches);

// Get departments by branch ID
router.get("/:branchId/departments", getDepartmentsByBranch);

module.exports = router;
