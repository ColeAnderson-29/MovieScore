const mongoose = require('mongoose');

async function connectDatabase() {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('Set MONGODB_URI in backend/.env');
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

module.exports = connectDatabase;
