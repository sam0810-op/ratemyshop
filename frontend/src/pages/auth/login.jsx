import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const API_BASE = 'http://localhost:5000/api/auth';

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await axios.post(`${API_BASE}/login`, formData);
      localStorage.setItem('userInfo', JSON.stringify(res.data));

      setSuccess('Login successful! Redirecting...');

      setTimeout(() => {
        const role = res.data.user.role;
        if (role === 'System Administrator') {
          navigate('/admin');
        } else if (role === 'Store Owner') {
          navigate('/owner');
        } else {
          navigate('/user');
        }
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div id="container">
      <h1 className="app-title">RateMyStore</h1>

      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <div className="user-input">
          <label>Email</label><br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="user-input">
          <label>Password</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Login</button>

        <p>
          Don’t have an account? <span><a href="/signup">Signup</a></span>
        </p>
      </form>
    </div>
  );
};

export default Login;
