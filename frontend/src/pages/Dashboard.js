// pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  FaMapMarkerAlt, 
  FaUserShield, 
  FaExclamationTriangle,
  FaClock,
  FaShieldAlt,
  FaBell
} from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [safetyScore, setSafetyScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    initializeDashboard();
  }, [user, navigate]);

  const initializeDashboard = async () => {
    setIsLoading(true);
    await Promise.all([
      getCurrentLocation(),
      fetchAlerts(),
      calculateSafetyScore()
    ]);
    setIsLoading(false);
  };

  const getCurrentLocation = () => {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
            resolve();
          },
          (error) => {
            console.error('Error getting location:', error);
            resolve();
          },
          { 
            enableHighAccuracy: true, 
            timeout: 15000,
            maximumAge: 60000 
          }
        );
      } else {
        resolve();
      }
    });
  };

  const fetchAlerts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/alerts');
      setAlerts(response.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching alerts:', error);
      setAlerts([]);
    }
  };

  const calculateSafetyScore = async () => {
    const baseScore = 75;
    const hour = new Date().getHours();
    const timeBonus = (hour >= 6 && hour <= 18) ? 15 : (hour >= 19 && hour <= 21) ? 5 : -10;
    const finalScore = Math.min(100, baseScore + timeBonus);
    setSafetyScore(finalScore);
  };

  const handleSOS = async () => {
    if (!location) {
      alert('Please allow location access to send SOS');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/alerts/sos', {
        coordinates: location,
        address: 'Current location'
      });
      
      if (response.data) {
        alert('🚨 Emergency alert sent! Help is on the way.');
        fetchAlerts();
      }
    } catch (error) {
      console.error('Error sending SOS:', error);
      alert('Failed to send SOS alert. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your safety dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 text-lg">Your safety is our priority</p>
        </div>

        {/* Safety Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Safety Score</p>
                <p className="text-2xl font-bold text-gray-900">{safetyScore}/100</p>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  safetyScore >= 80 ? 'bg-green-100 text-green-800' :
                  safetyScore >= 60 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {safetyScore >= 80 ? 'Safe' : safetyScore >= 60 ? 'Moderate' : 'Be Cautious'}
                </span>
              </div>
              <FaShieldAlt className="h-8 w-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Alerts</p>
                <p className="text-2xl font-bold text-gray-900">{alerts.filter(a => a.status === 'active').length}</p>
                <span className="text-xs text-gray-500">Need attention</span>
              </div>
              <FaBell className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Trusted Contacts</p>
                <p className="text-2xl font-bold text-gray-900">{user?.trustedContacts?.length || 0}</p>
                <span className="text-xs text-gray-500">Emergency contacts</span>
              </div>
              <FaUserShield className="h-8 w-8 text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Time</p>
                <p className="text-2xl font-bold text-gray-900">2.1min</p>
                <span className="text-xs text-gray-500">Average</span>
              </div>
              <FaClock className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Emergency SOS Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-red-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FaExclamationTriangle className="h-5 w-5 text-red-500 mr-2" />
                Emergency SOS
              </h3>
              <div className="text-center">
                <button
                  onClick={handleSOS}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-full text-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-2xl w-full"
                >
                  🚨 EMERGENCY SOS
                </button>
                <p className="text-sm text-gray-600 mt-3">
                  Press in case of emergency. Contacts and authorities will be notified immediately.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 py-3 px-4 rounded-lg text-left transition duration-200">
                  📍 Share Live Location
                </button>
                <button className="w-full bg-green-100 hover:bg-green-200 text-green-700 py-3 px-4 rounded-lg text-left transition duration-200">
                  👥 Manage Trusted Contacts
                </button>
                <button className="w-full bg-purple-100 hover:bg-purple-200 text-purple-700 py-3 px-4 rounded-lg text-left transition duration-200">
                  🗺️ Find Safe Routes
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Location Map */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FaMapMarkerAlt className="h-5 w-5 text-blue-500 mr-2" />
                Your Current Location
              </h3>
              <div className="map-container">
                {location ? (
                  <iframe
                    width="100%"
                    height="300"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight="0"
                    marginWidth="0"
                    src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
                    title="Current Location"
                    className="rounded-lg"
                  ></iframe>
                ) : (
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Getting your location...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FaBell className="h-5 w-5 text-orange-500 mr-2" />
                Recent Safety Alerts
              </h3>
              {alerts.length > 0 ? (
                <div className="space-y-3">
                  {alerts.map((alert, index) => (
                    <div key={index} className="border-l-4 border-red-500 bg-red-50 p-4 rounded">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">SOS Alert</span>
                        <span className="text-sm text-gray-500">
                          {new Date(alert.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No recent alerts</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;