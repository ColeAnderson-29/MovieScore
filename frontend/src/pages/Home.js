import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import FeaturedMovies from './FeaturedMovies';
import { useAuth } from '../AuthContext';
import '../App.css';

const demoPosters = {
    'Mad Max: Fury Road|2015': 'mad-max-fury-road.jpg',
    'The Grand Budapest Hotel|2014': 'grand-budapest.jpeg',
    'The Shawshank Redemption|1994': 'shawshank.jpg',
    'The Lighthouse|2019': 'the-lighthouse.jpg',
    'Arrival|2016': 'arrival.JPG',
    'Interstellar|2014': 'interstellar.jpg'
};

function Home() {
    const { user, isInWatchlist, toggleWatchlist } = useAuth();
    const [status, setStatus] = useState("loading");
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");

   //Loads movies
    useEffect(() => {
        axios.get('http://localhost:5000/api/movies')
            .then(res => {
                setMovies(res.data);
                setStatus("ready");
            })
            .catch(() => setStatus("error"));
    }, []);

    //Search by title
    const searchText = search.toLowerCase();
    let searchResults = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchText)
    );

    //Search by genre
    const genreText = genre.toLowerCase();
    searchResults = searchResults.filter(movie =>
        movie.genre.toLowerCase().includes(genreText)
    );

    return (
        <div>
            <h1 className="visually-hidden">Browse movies</h1>
            <div className="filters">
                <label>
                    Search by title
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="e.g. Arrival"
                    />
                </label>

                <label>
                    Genre
                    <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                        <option value="">All Genres</option>
                        <option value="Action">Action</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Drama">Drama</option>
                        <option value="Horror">Horror</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                    </select>
                </label>
            </div>

            <FeaturedMovies movies={movies} />

            {status === "loading" && <p role="status">Loading movies…</p>}
            {status === "error" && <p role="alert">Could not load movies. Check that the MovieScore API is running, then reload.</p>}
            {status === "ready" && searchResults.length === 0 && <p>No movies match your filters.</p>}

            <h2 className="catalog-heading">Movies</h2>
            <div className="grid-container">
                {searchResults.map(movie => {
                    const poster = demoPosters[`${movie.title}|${movie.year}`];

                    return (
                        <div className="card poster-card" key={movie._id}>
                            <div
                                className="card-poster"
                                aria-hidden="true"
                                style={poster ? {
                                    backgroundImage: `url("${process.env.PUBLIC_URL}/posters/${poster}")`
                                } : undefined}
                            />
                            {user && (
                                <button
                                    type="button"
                                    className="watchlist-toggle"
                                    title={isInWatchlist(movie._id) ? 'Remove from Watchlist' : 'Add to Watchlist'}
                                    aria-label={isInWatchlist(movie._id) ? 'Remove from Watchlist' : 'Add to Watchlist'}
                                    onClick={() => toggleWatchlist(movie._id)}
                                >
                                    {isInWatchlist(movie._id) ? '✓' : '+'}
                                </button>
                            )}
                            <div className="card-caption">
                                <h2><Link to={`/movies/${movie._id}`}>{movie.title}</Link></h2>
                                <p>{movie.genre} · {movie.year}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Home;