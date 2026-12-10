require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDatabase = require('./db');
const movies = require('./routes/movies');
const reviews = require('./routes/reviewRoutes');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({ database: connected ? 'connected' : 'unavailable' });
});
app.use('/api', movies);
app.use('/api', reviews);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
    if (err.status === 400) return res.status(400).json({ error: 'Invalid request body' });
    if (err.status === 413) return res.status(413).json({ error: 'Request body too large' });
    console.error('Unexpected API error:', err.name);
    res.status(500).json({ error: 'Unexpected server error' });
});

async function start() {
    const port = Number(process.env.PORT || 5000);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('Set PORT in backend/.env to an integer from 1 to 65535.');
    }

    await connectDatabase();
    console.log('MongoDB connected. ');
    app.listen(port, () => console.log(`MovieScore API listening on port ${port}`))
        .on('error', async (error) => {
            console.error(error.message);
            process.exitCode = 1;
            await mongoose.disconnect();
        });
}

if (require.main === module) {
    start().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = app;
