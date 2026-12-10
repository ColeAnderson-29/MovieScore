const mongoose = require('mongoose');

async function connectDatabase() {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('Set MONGODB_URI in backend/.env');
    try {
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    } catch {
        throw new Error('MongoDB connection failed. Check MONGODB_URI in backend/.env and confirm the database is reachable.');
    }
}

module.exports = connectDatabase;
