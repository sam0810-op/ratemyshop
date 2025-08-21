import React, { useEffect, useState } from "react";
import axios from "axios";
import "./owner.css";

const API_BASE = "http://localhost:5000/api";

const OwnerDashboard = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const headers = { Authorization: `Bearer ${userInfo.token}` };

  const [store, setStore] = useState({});
  const [ratings, setRatings] = useState([]);
  const [storeName, setStoreName] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");
  const [storeMsg, setStoreMsg] = useState("");

  useEffect(() => {
    fetchStoreRatings();
  }, []);

  const fetchStoreRatings = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/owner/store`, { headers });
      setStore(data.store);
      setRatings(data.ratings);
    } catch (err) {
      console.error(err);
    }
  };

  const updatePassword = async () => {
    setPasswordMsg("");
    try {
      await axios.put(
        `${API_BASE}/auth/change-password`,
        { currentPassword, newPassword },
        { headers }
      );
      setPasswordMsg("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setPasswordMsg(err.response?.data?.message || "Error updating password");
    }
  };

  const addStore = async () => {
    setStoreMsg("");
    if (!storeName || !storeAddress) {
      setStoreMsg("Please enter store name and address.");
      return;
    }
    try {
      const { data } = await axios.post(
        `${API_BASE}/owner/store`,
        { name: storeName, address: storeAddress },
        { headers }
      );
      setStore(data);
      setStoreMsg("Store added successfully!");
      setStoreName("");
      setStoreAddress("");
      fetchStoreRatings(); // Refresh ratings table
    } catch (err) {
      setStoreMsg(err.response?.data?.message || "Error adding store");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <div className="owner-dashboard">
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

      {/* Add Store */}
      <div className="add-store">
        <h2>Add / Update Store</h2>
        <input 
          type="text" placeholder="Store Name" 
          value={storeName} onChange={(e) => setStoreName(e.target.value)}
        />
        <input 
          type="text" placeholder="Store Address"
          value={storeAddress} onChange={(e) => setStoreAddress(e.target.value)}
        />
        <button onClick={addStore}>Add Store</button>
        {storeMsg && <p className="store-msg">{storeMsg}</p>}
      </div>

      {/* Store Stats */}
      {store.name && (
        <div className="store-info">
          <h2>Your Store: {store.name}</h2>
          <p>Address: {store.address}</p>
          <p>Average Rating: {store.rating || "N/A"}</p>
        </div>
      )}

      {/* Ratings Table */}
      <h2>Users Who Rated Your Store</h2>
      <table>
        <thead>
          <tr>
            <th>User Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {ratings.map(r => (
            <tr key={r._id}>
              <td>{r.userName}</td>
              <td>{r.userEmail}</td>
              <td>{r.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OwnerDashboard;
