const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.use((req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Must log in first' });
    next();
});

router.get('/watchlist', async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('watchlist');
        res.status(200).json(user.watchlist);
    } catch (err) {
        console.error('Error fetching watchlist:', err);
        res.status(400).json({ error: 'Could not fetch watchlist' });
    }
});

router.post('/watchlist/:movieId', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.user._id, {
            $addToSet: { watchlist: req.params.movieId }
        });
        res.status(204).end();
    } catch (err) {
        console.error('Error adding to watchlist:', err);
        res.status(400).json({ error: 'Invalid movie Id' });
    }
});

router.delete('/watchlist/:movieId', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.user._id, {
            $pull: { watchlist: req.params.movieId }
        });
        res.status(204).end();
    } catch (err) {
        console.error('Error removing from watchlist:', err);
        res.status(400).json({ error: 'Invalid movie Id' });
    }
});

module.exports = router;
