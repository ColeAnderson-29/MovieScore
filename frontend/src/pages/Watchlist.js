import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { getMoviePoster } from './moviePosters';
import { useAuth } from '../AuthContext';
import '../App.css';

const API_URL = 'http://localhost:5000/api';

function Watchlist() {
    const { toggleWatchlist } = useAuth();
    const [status, setStatus] = useState('loading');
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get(`${API_URL}/watchlist`)
            .then(({ data }) => {
                setMovies(data);
                setStatus('ready');
            })
            .catch(() => setStatus('error'));
    }, []);

    async function removeFromWatchlist(movieId) {
        try {
            await toggleWatchlist(movieId);
            setMovies(movies.filter(movie => movie._id !== movieId));
        } catch {
            alert('Could not remove this movie from your watchlist.');
        }
    }

    return (
        <>
            <h1>My Watchlist</h1>

            {status === 'loading' && <p role="status">Loading watchlist...</p>}
            {status === 'error' && <p role="alert">Could not load your watchlist.</p>}
            {status === 'ready' && movies.length === 0 && <p>Your watchlist is empty.</p>}

            <div className="grid-container">
                {movies.map(movie => {
                    const poster = getMoviePoster(movie);

                    return (
                        <div className="card poster-card" key={movie._id}>
                            <div
                                className="card-poster"
                                aria-hidden="true"
                                style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
                            />
                            <div className="card-caption">
                                <h2><Link to={`/movies/${movie._id}`}>{movie.title}</Link></h2>
                                <p>{movie.genre} · {movie.year}</p>
                                <button type="button" onClick={() => removeFromWatchlist(movie._id)}>
                                    Remove from Watchlist
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}

export default Watchlist;
