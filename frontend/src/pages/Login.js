import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../App.css';

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(credentials.email, credentials.password);
            navigate('/', { replace: true });
        } catch (err) {
            setError(err.response?.data?.error || 'Could not log in.');
        }
    };

    return (
        <>
            <Link className="back-link" to="/">
                <span aria-hidden="true">←</span> Back to Browse
            </Link>

            <form className="form-container" onSubmit={handleSubmit}>
                <h1>Log In</h1>
                <p><label>Email<input
                    type="email"
                    name="email"
                    value={credentials.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                /></label></p>
                <p><label>Password<input
                    type="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                /></label></p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Log In</button>
                <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
            </form>
        </>
    );
}

export default Login;
