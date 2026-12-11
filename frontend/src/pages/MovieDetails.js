import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getMoviePoster } from './moviePosters';
import ReviewSection from "../ReviewSection";
import { useAuth } from '../AuthContext';
import '../App.css';

function MovieDetails() {
    const { user, isInWatchlist, toggleWatchlist } = useAuth();
    const { movieId } = useParams();
    const navigate = useNavigate();
    const [result, setResult] = useState(null);
    const [deleteError, setDeleteError] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        axios.get('http://localhost:5000/api/movies/' + movieId, { signal: controller.signal })
            .then(({ data }) => setResult({ movieId, movie: data }))
            .catch(error => {
                if (controller.signal.aborted) return;
                const message = error.response?.status === 404 ? 'Movie not found.' : 'Could not load this movie.';
                setResult({ movieId, error: message });
            });
        return () => controller.abort();
    }, [movieId]);

    async function deleteMovie() {
        if (!window.confirm('Delete this movie from the catalog?')) return;
        setDeleteError('');
        setDeleting(true);
        try {
            await axios.delete('http://localhost:5000/api/movies/' + movieId);
            navigate('/');
        } catch {
            setDeleteError('Could not delete this movie.');
            setDeleting(false);
        }
    }

    const backLink = (
        <Link className='back-link' to="/">
            <span aria-hidden='true'>←</span> Back to Browse
        </Link>
    );

    if (result?.movieId !== movieId) {
        return <>{backLink}<p role="status">Loading movie...</p></>;
    }

    if (result.error) {
        return <>{backLink}<p role="alert">{result.error}</p></>;
    }

    const { movie } = result;
    const poster = getMoviePoster(movie);

    return (
        <>
            {backLink}
            
            <div className="movie-detail-layout">
                <article className="movie-details">
                    <p className="movie-meta">{movie.genre} · {movie.year}</p>
                    <h1>{movie.title}</h1>
                    <p className="movie-description">{movie.description}</p>
                    <div className="actions">
                        {user && (
                            <button type="button" onClick={() => toggleWatchlist(movie._id)}>
                                {isInWatchlist(movie._id) ? 'Remove from Watchlist' : '+ Watchlist'}
                            </button>
                        )}
                        <Link className="button button-secondary" to={`/edit/${movie._id}`}>Edit Movie</Link>
                        <button type="button" className="danger" onClick={deleteMovie} disabled={deleting}>
                            {deleting ? 'Deleting...' : 'Delete Movie'}
                        </button>
                    </div>
                    {deleteError && <p role="alert">{deleteError}</p>}
                </article>

                {poster && (
                    <img
                        className="movie-detail-poster"
                        src={poster}
                        alt={`Poster for ${movie.title}`}
                        width="400"
                        height="600"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                )}
            </div>
            <ReviewSection movieId={movie._id} />
        </>
    );
}

export default MovieDetails;
