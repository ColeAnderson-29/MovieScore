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
                </>
            ) : (
                <p>Movie not found.</p>
            )}
            <Link to='/'>Home</Link>
        </>
        );
}

export default MovieDetails;
