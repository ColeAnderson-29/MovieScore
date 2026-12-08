const express = require('express');
const router = express.Router();
const Review = require('../models/review');

router.get('/reviews/:movieId', async(req, res) => {
    try {
        //make sure field name is actually username and model is User
        const reviews = await Review.find({movie: req.params.movieId}).populate('user', 'username');
        res.status(200).json(reviews);
    } catch(err) {
        console.error('Error fetching reviews:', err);
        res.status(400).json({error: 'Invalid movie Id'});
    }
});

router.post('/reviews', async(req, res) => {
    try {
        if(!req.user) {
            return res.status(401).json({error: 'Must log in first'});
        }

        const newReview = new Review({
            movie: req.body.movie,
            user: req.user._id,
            rating: req.body.rating,
            comment: req.body.comment
        });

        await newReview.save();
        res.status(201).json(newReview);
    } catch(err) {
        console.error('Error adding review:', err);
        res.status(400).json({error: 'Invalid review data'});
    }
});

router.put('/reviews/:id', async(req, res) => {
    try {
        if(!req.user) {
            return res.status(401).json({error: 'Must log in first'});
        }

        const review = await Review.findById(req.params.id);

        if(!review) {
            return res.status(404).json({error: 'Review not found'});
        }
        if(review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({error: 'You cannot edit this review'});
        }

        review.rating = req.body.rating;
        review.comment = req.body.comment;

        await review.save();
        res.status(200).json(review);
    } catch(err) {
        console.error('Error updating review:', err);
        res.status(400).json({error: 'Invalid review Id or update data'});
    }
});

router.delete('/reviews/:id', async(req, res) => {
    try {
        if(!req.user) {
            return res.status(401).json({error: 'Must log in first'});
        }

        const review = await Review.findById(req.params.id);

        if(!review) {
            return res.status(404).json({error: 'Review not found'});
        }
        if(review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({error: 'You cannot delete this review'});
        }

        await Review.findByIdAndDelete(req.params.id);
        res.status(204).end();
    } catch(err) {
        console.error('Error deleting review:', err);
        res.status(400).json({error: 'Invalid review Id'});
    }
});

module.exports = router;