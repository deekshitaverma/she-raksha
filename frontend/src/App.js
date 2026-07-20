import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import GuestSOS from './components/GuestSOS.jsx';
import Navbar from './components/Layout/Navbar.js';
import Login from './components/Auth/Login.js';
import Register from './components/Auth/Register.js';
import Dashboard from './pages/Dashboard.js';
import AdminDashboard from './pages/AdminDashboard.js';
import Resources from './pages/Resources.js';
import SafeSpots from './pages/SafeSpots.js'; // Add this import
import PrivateRoute from './components/Auth/PrivateRoute.js';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/guest-sos" element={<GuestSOS />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/safe-locations" element={<SafeSpots />} /> {/* Add this line */}
            
            {/* Private Routes */}
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;