import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const API_BASE = 'http://localhost:5000/api/auth';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    role: 'Customer', // matches backend enum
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
      const res = await axios.post(`${API_BASE}/signup`, formData);
      localStorage.setItem('userInfo', JSON.stringify(res.data));

      setSuccess('Signup successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error signing up');
    }
  };

  return (
    <div id="container">
      <h1 className="app-title">RateMyStore</h1>

      <div className="signup-box">
        <h2>Create Account</h2>
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="user-input">
            <label>Name</label><br />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="  Enter your full name"
              required
            />
          </div>

          <div className="user-input">
            <label>Email</label><br />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="  Enter your email"
              required
            />
          </div>

          <div className="user-input">
            <label>Address</label><br />
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="  Enter your address"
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
              placeholder="  Enter password"
              required
            />
          </div>

          <div className="user-input">
            <label id="role">Role</label><br />
            <select class="select"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required>
              <option value="System Administrator">System Administrator</option>
              <option value="Customer">Customer</option>
              <option value="Store Owner">Store Owner</option>
            </select>
          </div>

          <button type="submit" className="signup-btn">Signup</button>

          <p className="login-redirect">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
