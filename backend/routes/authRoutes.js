const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/user');

const SESSION_DURATION_DAYS = 7;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_DURATION_DAYS * MS_PER_DAY
};

function signToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: `${SESSION_DURATION_DAYS}d` });
}

function toPublicUser(user) {
    return { _id: user._id, username: user.username, email: user.email };
}

router.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'username, email, and password are required' });
        }

        const user = new User({ username, email, passwordHash: password });
        await user.save();

        const token = signToken(user._id);
        res.cookie('token', token, COOKIE_OPTIONS);
        res.status(201).json(toPublicUser(user));
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ error: 'Username or email already in use' });
        }
        console.error('Error signing up:', err);
        res.status(400).json({ error: 'Invalid signup data' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = signToken(user._id);
        res.cookie('token', token, COOKIE_OPTIONS);
        res.status(200).json(toPublicUser(user));
    } catch (err) {
        console.error('Error logging in:', err);
        res.status(400).json({ error: 'Invalid login data' });
    }
});

router.post('/logout', (req, res) => {
    res.clearCookie('token', COOKIE_OPTIONS);
    res.status(204).end();
});

router.get('/me', (req, res) => {
    if (!req.user) return res.status(401).json({ error: 'Not logged in' });
    res.status(200).json(toPublicUser(req.user));
});

module.exports = router;
