
const express = require("express");
const router = express.Router();

const {
    createShift,
    getAllShifts
} = require("../controllers/shiftController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Manager creates a shift
router.post(
    "/",
    protect,
    authorizeRoles("MANAGER"),
    createShift
);

// Manager views all shifts
router.get(
    "/",
    protect,
    authorizeRoles("MANAGER"),
    getAllShifts
);

module.exports = router;
