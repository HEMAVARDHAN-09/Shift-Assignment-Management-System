
const express = require("express");
const router = express.Router();

const {
    createShift,
    getAllShifts,
    updateShift,
    deleteShift
} = require("../controllers/shiftController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Manager-only routes
router.post("/", protect, authorizeRoles("MANAGER"), createShift);
router.get("/", protect, authorizeRoles("MANAGER"), getAllShifts);
router.put("/:id", protect, authorizeRoles("MANAGER"), updateShift);
router.delete("/:id", protect, authorizeRoles("MANAGER"), deleteShift);

module.exports = router;
