import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import '../App.css';

function EditMovie() {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState({ title: '', genre: '', year: '', description: '' });

    const [loadState, setLoadState] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        axios.get('http://localhost:5000/api/movies/' + movieId, {
            signal: controller.signal
        })
            .then(res => {
                setMovie(res.data);
                setLoadState({ movieId });
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setLoadState({ movieId, error: 'Could not load this movie.' });
                }
            });

        return () => controller.abort();
    }, [movieId]);

    //Saves typing
    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovie(prevState => ({ ...prevState, [name]: value }));
    };

    //Edits movie
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put("http://localhost:5000/api/movies", movie);
            navigate('/', { replace: true });
        } catch (err) {
            alert("Cannot update movie.");
            console.error(err);
        }
    };
    if (loadState?.movieId !== movieId) {
        return <p role="status">Loading movie...</p>;
    }

    if (loadState.error) {
        return <p role="alert">{loadState.error}</p>;
    }

    //Movie form
    return (
        <>
            <Link className="back-link" to="/">
                <span aria-hidden="true">←</span> Back to Browse
            </Link>
            <form className="form-container" onSubmit={handleSubmit}>
        
            <h1>Edit Movie</h1>
            <p><label>Title<input
                type="text"
                name="title"
                value={movie.title}
                onChange={handleChange}
                placeholder="Title"
                required
            /></label></p>
            <p><label>Genre<select name="genre" value={movie.genre} onChange={handleChange} required>
                <option value="">Select Genre</option>
                <option value="Action">Action</option>
                <option value="Comedy">Comedy</option>
                <option value="Drama">Drama</option>
                <option value="Horror">Horror</option>
                <option value="Sci-Fi">Sci-Fi</option>
            </select></label></p>
            <p><label>Release year<input
                type="number"
                name="year"
                value={movie.year}
                onChange={handleChange}
                placeholder="Year"
                min="1900"
                max="2027"
                required
            /></label></p>
            <p><label>Description<textarea
                name="description"
                value={movie.description}
                onChange={handleChange}
                placeholder="Description"
                rows="5"
                cols="30"
                required
            ></textarea></label></p>
            <button type="submit">Save Movie</button>
            </form>
        </>
    );
}

export default EditMovie;