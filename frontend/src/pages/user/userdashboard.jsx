import React, { useEffect, useState } from "react";
import axios from "axios";
import "./user.css";

const API_BASE = "http://localhost:5000/api";

const CustomerDashboard = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const headers = { Authorization: `Bearer ${userInfo.token}` };

  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", address: "" });
  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");
  const [ratings, setRatings] = useState({}); // storeId -> rating

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    const { data } = await axios.get(`${API_BASE}/stores`, { params: filters, headers });
    setStores(data);

    // Initialize rating states
    const initialRatings = {};
    data.forEach(store => {
      initialRatings[store._id] = store.userRating || 0;
    });
    setRatings(initialRatings);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (storeId, value) => {
    setRatings({ ...ratings, [storeId]: value });
  };

  const submitRating = async (storeId) => {
    try {
      await axios.post(`${API_BASE}/stores/${storeId}/rate`, { rating: ratings[storeId] }, { headers });
      fetchStores();
    } catch (err) {
      console.error(err);
    }
  };

  const updatePassword = async () => {
    setPasswordMsg("");
    try {
      await axios.put(`${API_BASE}/auth/change-password`, { currentPassword, newPassword }, { headers });
      setPasswordMsg("Password updated successfully!");
      setCurrentPassword(""); setNewPassword("");
    } catch (err) {
      setPasswordMsg(err.response?.data?.message || "Error updating password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <div className="customer-dashboard">
      <h1>Welcome, {userInfo.user.name}</h1>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>

      {/* Password Update */}
      <div className="password-update">
        <h2>Update Password</h2>
        <input 
          type="password" placeholder="Current Password"
          value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <input 
          type="password" placeholder="New Password"
          value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
        />
        <button onClick={updatePassword}>Update Password</button>
        {passwordMsg && <p className="password-msg">{passwordMsg}</p>}
      </div>

      {/* Filters */}
      <div className="filters">
        <input placeholder="Search by Name" name="name" value={filters.name} onChange={handleFilterChange}/>
        <input placeholder="Search by Address" name="address" value={filters.address} onChange={handleFilterChange}/>
        <button onClick={fetchStores}>Apply Filters</button>
      </div>

      {/* Store Table */}
      <h2>Registered Stores</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Submit/Update Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(store => (
            <tr key={store._id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.rating || "N/A"}</td>
              <td>
                <input 
                  type="number" min={1} max={5}
                  value={ratings[store._id] || 0}
                  onChange={(e) => handleRatingChange(store._id, e.target.value)}
                />
              </td>
              <td>
                <button onClick={() => submitRating(store._id)}>Submit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerDashboard;
