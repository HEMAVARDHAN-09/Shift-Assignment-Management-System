
const express = require("express");
const router = express.Router();

const {
    assignShift,
    getMyAssignments,
    getAllAssignments
} = require("../controllers/assignmentController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Manager assigns a shift to staff
router.post(
    "/assign",
    protect,
    authorizeRoles("MANAGER"),
    assignShift
);

// Staff views their own shifts
router.get(
    "/my",
    protect,
    authorizeRoles("STAFF"),
    getMyAssignments
);

// Manager views all assignments
router.get(
    "/all",
    protect,
    authorizeRoles("MANAGER"),
    getAllAssignments
);

module.exports = router;
