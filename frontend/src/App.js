import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import EditMovie from './pages/EditMovie';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Watchlist from './pages/Watchlist';
import './App.css';

function NavAuthLinks() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <>
        <NavLink className="nav-action" to="/login">Log In</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
      </>
    );
  }

  return (
    <>
      <NavLink to="/watchlist">Watchlist</NavLink>
      <span>{user.username}</span>
      <button type="button" onClick={logout}>Log Out</button>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <nav className="navbar">
          <Link className="brand" to="/">MovieScore</Link>
          <NavLink to="/" end>Browse</NavLink>
          <NavLink className="nav-action" to="/add">Add Movie</NavLink>
          <NavAuthLinks />
        </nav>
        <main className="page-shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies/:movieId" element={<MovieDetails />} />
            <Route path="/add" element={<AddMovie />} />
            <Route path="/edit/:movieId" element={<EditMovie />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/watchlist" element={<ProtectedRoute><Watchlist /></ProtectedRoute>} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;
