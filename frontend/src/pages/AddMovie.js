import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

function AddMovie() {
    const navigate = useNavigate();
    const [movie, setMovie] = useState({ title: '', genre: '', year: '', description: '' });

    //Saves typing
    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovie(prevState => ({ ...prevState, [name]: value }));
    };

    //Adds movie
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/movies', movie);
            navigate('/', { replace: true });
        } catch (error) {
            alert('Error saving movie');
        }
    };

    //Movie form
    return (
        <>
            <Link className="back-link" to="/">
                <span aria-hidden="true">←</span> Back to Browse
            </Link>

            <form className="form-container" onSubmit={handleSubmit}>

            <h1>Add Movie</h1>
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

export default AddMovie;