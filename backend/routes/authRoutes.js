
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile route
router.get("/profile", protect, (req, res) => {
    res.json({
        success: true,
        user: req.user
    });
});

// Manager-only test route
router.get("/manager-test", protect, authorizeRoles("MANAGER"), (req, res) => {
    res.json({
        success: true,
        message: "Welcome Manager!"
    });
});

module.exports = router;
