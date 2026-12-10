import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import '../App.css';

function MovieDetails() {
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

    if (result?.movieId !== movieId) return <p role="status">Loading movie…</p>;
    if (result.error) return <p role="alert">{result.error}</p>;

    const { movie } = result;
    return (
        <article className="movie-details">
            <p className="movie-meta">{movie.genre} · {movie.year}</p>
            <h1>{movie.title}</h1>
            <p>{movie.description}</p>
            <div className="actions">
                <Link className="button" to={`/edit/${movie._id}`}>Edit Movie</Link>
                <button className="secondary" onClick={deleteMovie} disabled={deleting}>Delete Movie</button>
            </div>
            {deleteError && <p role="alert">{deleteError}</p>}
        </article>
    );
}

export default MovieDetails;
