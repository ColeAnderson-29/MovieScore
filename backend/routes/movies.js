const express = require('express');
const router = express.Router();
const Movie = require('../models/movie');

router.get('/movies', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).json(movies);
    } catch (err) {
        console.error('Error fetching movies:', err);
        res.status(500).json({ error: 'Server error fetching movies' });
    }
});

router.get('/movies/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ error: 'Movie not found' });
        res.status(200).json(movie);
    } catch (err) {
        console.error('Error fetching movie:', err);
        res.status(400).json({ error: 'Invalid movie ID' });
    }
});

router.post('/movies', async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        await newMovie.save();
        res.status(201).json(newMovie);
    } catch (err) {
        console.error('Error adding movie:', err);
        res.status(400).json({ error: 'Invalid movie data' });
    }
});

router.put('/movies', async (req, res) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(req.body._id, req.body, {
            new: true,
            runValidators: true
        });

        if (!updatedMovie) return res.status(404).json({ error: 'Movie not found' });

        res.status(204).end();
    } catch (err) {
        console.error('Error updating movie:', err);
        res.status(400).json({ error: 'Invalid update data' });
    }
});

router.delete('/movies/:id', async (req, res) => {
    try {
        const result = await Movie.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ error: 'Movie not found' });
        res.status(204).end();
    } catch (err) {
        console.error('Error deleting movie:', err);
        res.status(400).json({ error: 'Invalid movie ID' });
    }
});

module.exports = router;