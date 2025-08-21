import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">
      <h1 className="app-title">RateMyStore</h1>
      <p className="app-info">
        RateMyStore is a platform for managing and rating stores with distinct user roles: System Administrator, Normal User, and Store Owner.
System Administrators can manage users and stores, view dashboards with total users, stores, and ratings, and apply filters to listings.
Normal Users can sign up, log in, browse all stores, search by name or address, submit and update ratings, and manage their account.
Store Owners can log in, view ratings submitted by users for their store, see the average rating, and update their password.
The app allows secure signup and login procedures, with role-based dashboards for each user type.
Users can log out safely after completing their tasks.
Overall, RateMyStore provides an organized, user-friendly platform for rating stores, managing accounts, and monitoring store performance efficiently.
      </p>

      <div className="homepage-buttons">
        <button onClick={() => navigate("/login")}>Sign In</button>
        <button onClick={() => navigate("/signup")}>Sign Up</button>
      </div>
    </div>
  );
};

export default Homepage;
