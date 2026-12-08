const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    genre: { type: String, required: true },
    year: { type: Number, required: true, min: 1900, max: 2027 },
    description: { type: String, required: true }
});

module.exports = mongoose.model('Movie', movieSchema);