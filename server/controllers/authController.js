const authService = require("../services/authService");

// Signup Controller
const signupController = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const result = await authService.signup({ username, email, password });
        return res.status(201).json(result);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

// Login Controller
const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login({ email, password });
        return res.status(200).json(result);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

module.exports = {
    signupController,
    loginController
};