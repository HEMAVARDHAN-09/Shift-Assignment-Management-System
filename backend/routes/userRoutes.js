
const express = require("express");
const router = express.Router();

const { getAllStaff } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Only managers can view registered staff
router.get("/staff", protect, authorizeRoles("MANAGER"), getAllStaff);

module.exports = router;
