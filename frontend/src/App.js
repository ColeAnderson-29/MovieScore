import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import EditMovie from './pages/EditMovie';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/add">Add Movie</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:movieId" element={<MovieDetails />} />
        <Route path="/add" element={<AddMovie />} />
        <Route path="/edit/:movieId" element={<EditMovie />} />
      </Routes>
    </Router>
  );
}

export default App;
