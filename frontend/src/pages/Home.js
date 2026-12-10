import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../App.css';

function Home() {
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
            <h1>Browse movies</h1>
            <div className="filters">
                <input type="search" aria-label="Search movies" value={search} onChange={(e) =>
                    setSearch(e.target.value)} placeholder="Search movies" />

                <select aria-label="Filter by genre" value={genre} onChange={(e) =>
                    setGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    <option value="Action">Action</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Drama">Drama</option>
                    <option value="Horror">Horror</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                </select>
            </div>
            {status === "loading" && <p role="status">Loading movies…</p>}
            {status === "error" && <p role="alert">Could not load movies. Check that the MovieScore API is running, then reload.</p>}
            {status === "ready" && searchResults.length === 0 && <p>No movies match your filters.</p>}

            <div className="grid-container">
                {searchResults.map(movie => (
                    <div className="card" key={movie._id}>
                        <h2><Link to={`/movies/${movie._id}`}>{movie.title}</Link></h2>
                        <p>{movie.genre} · {movie.year}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;