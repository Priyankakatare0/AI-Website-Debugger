const express = require("express");
const router = express.Router();

const { signupController, loginController } = require("../controllers/authController");
const { jwtMiddleware } = require("../services/jwt");

// Signup route
router.post("/signup", signupController);

// Login route
router.post("/login", loginController);

module.exports = router;