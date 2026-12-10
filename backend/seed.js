require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('./db');
const Movie = require('./models/movie');

const movies = [
    { title: 'Mad Max: Fury Road', genre: 'Action', year: 2015, description: 'Fugitives cross a desert wasteland in a heavily armored truck with a warlord in pursuit.' },
    { title: 'The Grand Budapest Hotel', genre: 'Comedy', year: 2014, description: 'A hotel concierge and his lobby boy become entangled in a dispute over a priceless painting.' },
    { title: 'Memories of Murder', genre: 'Drama', year: 2003, description: 'Detectives in a rural South Korean town struggle to solve a series of murders.' },
    { title: 'The Lighthouse', genre: 'Horror', year: 2019, description: 'Two lighthouse keepers grapple with isolation on a remote island off New England.' },
    { title: 'Arrival', genre: 'Sci-Fi', year: 2016, description: 'A linguist is recruited to communicate with visitors after spacecraft appear around the world.' },
    { title: 'Interstellar', genre: 'Sci-Fi', year: 2014, description: 'A former pilot joins a mission through a wormhole to search for a new home for humanity.' }
];

async function seed() {
    try {
        await connectDatabase();
        let added = 0;
        for (const movie of movies) {
            const result = await Movie.updateOne(
                { title: movie.title, year: movie.year },
                { $setOnInsert: movie },
                { upsert: true, runValidators: true }
            );
            added += result.upsertedCount;
        }
        console.log(`Added ${added} demo movies. Existing entries were preserved.`);
    } finally {
        await mongoose.disconnect();
    }
}

seed().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
