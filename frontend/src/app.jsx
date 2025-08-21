import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/homepage/homepage';  
import Signup from './pages/auth/signup';
import Login from './pages/auth/login';
import AdminDashboard from './pages/admin/admindashboard';
import UserDashboard from './pages/user/userdashboard';
import OwnerDashboard from './pages/owner/ownerdashboard';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />  {/* Default landing page */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/owner" element={<OwnerDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
