import React, { useEffect, useState } from "react";
import axios from "axios";
import './admin.css';

const API_BASE = "http://localhost:5000/api/admin";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const headers = { Authorization: `Bearer ${userInfo.token}` };

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/stats`, { headers });
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/users`, { params: filters, headers });
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStores = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/stores`, { params: filters, headers });
      setStores(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <button onClick={handleLogout}>Logout</button>

      <div className="stats">
        <p>Total Users: {stats.totalUsers}</p>
        <p>Total Stores: {stats.totalStores}</p>
        <p>Total Ratings: {stats.totalRatings}</p>
      </div>

      <div className="filters">
        <input placeholder="Name" name="name" value={filters.name} onChange={handleFilterChange} />
        <input placeholder="Email" name="email" value={filters.email} onChange={handleFilterChange} />
        <input placeholder="Address" name="address" value={filters.address} onChange={handleFilterChange} />
        <select name="role" value={filters.role} onChange={handleFilterChange}>
          <option value="">All Roles</option>
          <option value="System Administrator">System Administrator</option>
          <option value="Store Owner">Store Owner</option>
          <option value="Customer">Customer</option>
        </select>
        <button onClick={() => { fetchUsers(); fetchStores(); }}>Apply Filters</button>
      </div>

      <h2>Users</h2>
      <table border={1}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Stores</h2>
      <table border={1}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.rating || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
