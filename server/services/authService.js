const bcrypt = require("bcryptjs");
const userModel = require("../models/user");
const { generateToken } = require("./jwt");

// Signup
const signup = async ({ username, email, password }) => {
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists with this email");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new userModel({
        username,
        email,
        password: hashedPassword
    });
    await user.save();

    const token = generateToken({
        id: user._id,
        username: user.username,
        email: user.email
    });

    return {
        message: "User registered successfully",
        user: { id: user._id, username: user.username, email: user.email },
        token
    };
};

// Login
const login = async ({ email, password }) => {
    const user = await userModel.findOne({ email }); // corrected 'emial' typo
    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken({
        id: user._id,
        username: user.username,
        email: user.email
    });
    
    return {
        message: "Login successful",
        user: { id: user._id, username: user.username, email: user.email },
        token
    };
};

module.exports = {
    signup,
    login
};