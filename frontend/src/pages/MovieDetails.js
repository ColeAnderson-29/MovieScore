import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import '../App.css';

function MovieDetails() {
    
    //gets movie id from url
    const { movieId } = useParams();
    const [movie, setMovie] = useState('');

    //loads movie 
    useEffect(() => {
        axios.get('http://localhost:5000/api/movies/' + movieId)
            .then(res => setMovie(res.data))
            .catch(err => console.error('Error fetching movie'));
    }, [movieId]);

    //Delete Movie
    async function deleteMovie() {
        try {
            const response = await fetch("http://localhost:5000/api/movies/" + movieId, {
                method: "DELETE"
            });

            if (response.ok) {
                alert("Movie deleted.");
                setMovie('');
            } else {
                throw new Error("Delete failed");
            }
        } catch (err) {
            alert("Cannot delete movie.");
            console.error(err);
        }
    }

    //shows movie info and error if needed
    return (
        <>
            <h1>Movie Details</h1>
            {movie ? (
                <>
                    <p>Title: {movie.title}</p>
                    <p>Genre: {movie.genre}</p>
                    <p>Year: {movie.year}</p>
                    <p>Description: {movie.description}</p>
                    <Link to={`/edit/${movie._id}`}>Edit Movie</Link>
                    <button onClick={deleteMovie}>Delete movie</button>
                </>
            ) : (
                <p>Movie not found.</p>
            )}
        </>
    );
}

export default MovieDetails;
