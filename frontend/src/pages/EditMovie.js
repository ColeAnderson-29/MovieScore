import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import '../App.css';

function EditMovie() {
    const { movieId } = useParams();
    const [movie, setMovie] = useState({ title: '', genre: '', year: '', description: '' });

    //Loads Movie
    useEffect(() => {
        axios.get('http://localhost:5000/api/movies/' + movieId)
            .then(res => setMovie(res.data))
            .catch(err => console.error('Error fetching movie'));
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
            const response = await fetch("http://localhost:5000/api/movies", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(movie)
            });

            if (response.ok) {
                alert("Movie updated successfully.");
            } else {
                throw new Error("Update failed");
            }
        } catch (err) {
            alert("Cannot update movie.");
            console.error(err);
        }
    };

    //Movie form
    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <h2>Edit Movie</h2>
            <p><input
                type="text"
                name="title"
                value={movie.title}
                onChange={handleChange}
                placeholder="Title"
                required
            /></p>
            <p><select name="genre" value={movie.genre} onChange={handleChange} required>
                <option value="">Select Genre</option>
                <option value="Action">Action</option>
                <option value="Comedy">Comedy</option>
                <option value="Drama">Drama</option>
                <option value="Horror">Horror</option>
                <option value="Sci-Fi">Sci-Fi</option>
            </select></p>
            <p><input
                type="number"
                name="year"
                value={movie.year}
                onChange={handleChange}
                placeholder="Year"
                min="1900"
                max="2027"
                required
            /></p>
            <p><textarea
                name="description"
                value={movie.description}
                onChange={handleChange}
                placeholder="Description"
                rows="5"
                cols="30"
                required
            ></textarea></p>
            <button type="submit">Save Movie</button>
        </form>
    );
}

export default EditMovie;