import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../App.css';

function Signup() {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signup(form.username, form.email, form.password);
            navigate('/', { replace: true });
        } catch (err) {
            setError(err.response?.data?.error || 'Could not sign up.');
        }
    };

    return (
        <>
            <Link className="back-link" to="/">
                <span aria-hidden="true">←</span> Back to Browse
            </Link>

            <form className="form-container" onSubmit={handleSubmit}>
                <h1>Sign Up</h1>
                <p><label>Username<input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                /></label></p>
                <p><label>Email<input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                /></label></p>
                <p><label>Password<input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                /></label></p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Sign Up</button>
                <p>Already have an account? <Link to="/login">Log in</Link></p>
            </form>
        </>
    );
}

export default Signup;
