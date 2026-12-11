import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_URL}/auth/me`)
            .then(({ data }) => setUser(data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    async function signup(username, email, password) {
        const { data } = await axios.post(`${API_URL}/auth/signup`, { username, email, password });
        setUser(data);
    }

    async function login(email, password) {
        const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
        setUser(data);
    }

    async function logout() {
        await axios.post(`${API_URL}/auth/logout`);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
