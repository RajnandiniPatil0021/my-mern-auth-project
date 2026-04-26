const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Sign Up Route
router.post('/signup', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const newUser = new User({ firstName, lastName, email, password });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        res.status(400).json({ error: "Email already exists or invalid data" });
    }
});

// Sign In Route
router.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (user) {
        res.status(200).json({ message: `Welcome back, ${user.firstName}!` });
    } else {
        res.status(401).json({ error: "Don't have an account? Sign Up" });
    }
});

module.exports = router;