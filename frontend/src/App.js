import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import EditMovie from './pages/EditMovie';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link className="brand" to="/">MovieScore</Link>
        <NavLink to="/" end>Browse</NavLink>
        <NavLink className="nav-action" to="/add">Add Movie</NavLink>
      </nav>
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
          <Route path="/add" element={<AddMovie />} />
          <Route path="/edit/:movieId" element={<EditMovie />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
