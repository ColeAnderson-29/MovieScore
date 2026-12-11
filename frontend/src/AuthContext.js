import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [watchlistIds, setWatchlistIds] = useState(new Set());

    function loadWatchlist() {
        return axios.get(`${API_URL}/watchlist`)
            .then(({ data }) => setWatchlistIds(new Set(data.map(movie => movie._id))))
            .catch(() => setWatchlistIds(new Set()));
    }

    useEffect(() => {
        axios.get(`${API_URL}/auth/me`)
            .then(({ data }) => {
                setUser(data);
                return loadWatchlist();
            })
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    async function signup(username, email, password) {
        const { data } = await axios.post(`${API_URL}/auth/signup`, { username, email, password });
        setUser(data);
        setWatchlistIds(new Set());
    }

    async function login(email, password) {
        const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
        setUser(data);
        await loadWatchlist();
    }

    async function logout() {
        await axios.post(`${API_URL}/auth/logout`);
        setUser(null);
        setWatchlistIds(new Set());
    }

    function isInWatchlist(movieId) {
        return watchlistIds.has(movieId);
    }

    async function toggleWatchlist(movieId) {
        if (isInWatchlist(movieId)) {
            await axios.delete(`${API_URL}/watchlist/${movieId}`);
            setWatchlistIds(previous => {
                const next = new Set(previous);
                next.delete(movieId);
                return next;
            });
        } else {
            await axios.post(`${API_URL}/watchlist/${movieId}`);
            setWatchlistIds(previous => new Set(previous).add(movieId));
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, logout, isInWatchlist, toggleWatchlist }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
