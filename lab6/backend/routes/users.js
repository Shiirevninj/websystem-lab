const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "бүгдийг бөглөх шаардалагтай" });

    try {
        if (await User.findOne({ email })) return res.status(400).json({ message: "Email аль хэдийн байна" });

        const newUser = await User.create({ name, email, password });

        req.session.userId = newUser._id;

        res.json({ id: newUser._id, name, email });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email/password хэрэглтэй" });

    try {
        const user = await User.findOne({ email, password });
        if (!user) return res.status(400).json({ message: "буруу байна" });

        req.session.userId = user._id;

        res.json({ id: user._id, name: user.name, email: user.email });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: "Logged out" });
    });
});

router.get('/session', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ message: "хэрэглэгч байхгүй" });
    try {
        const user = await User.findById(req.session.userId).select('-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
