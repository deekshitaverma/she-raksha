import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import io from 'socket.io-client';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    fetchAlerts();
    
    // Setup socket connection
    const newSocket = io('http://localhost:5000');
    newSocket.emit('join-admin-room');
    
    newSocket.on('new-alert', (alert) => {
      setAlerts(prev => [alert, ...prev]);
    });
    
    newSocket.on('alert-updated', (updatedAlert) => {
      setAlerts(prev => prev.map(alert => 
        alert._id === updatedAlert._id ? updatedAlert : alert
      ));
    });
    
    setSocket(newSocket);
    
    return () => newSocket.close();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/alerts');
      setAlerts(response.data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const updateAlertStatus = async (alertId, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/alerts/${alertId}/status`, {
        status
      });
    } catch (error) {
      console.error('Error updating alert:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-red-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-red-800">Active Alerts</h3>
          <p className="text-2xl font-bold text-red-600">
            {alerts.filter(a => a.status === 'active').length}
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-yellow-800">In Progress</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {alerts.filter(a => a.status === 'in-progress').length}
          </p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800">Resolved</h3>
          <p className="text-2xl font-bold text-green-600">
            {alerts.filter(a => a.status === 'resolved').length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert._id} className={`p-4 rounded-lg ${
                alert.status === 'active' ? 'admin-alert-active' :
                alert.status === 'in-progress' ? 'admin-alert-in-progress' :
                'admin-alert-resolved'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">{alert.user?.name}</h4>
                    <p className="text-sm text-gray-600">{alert.user?.phone}</p>
                    <p className="text-sm text-gray-600">{alert.location?.address}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(alert.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <select
                      value={alert.status}
                      onChange={(e) => updateAlertStatus(alert._id, e.target.value)}
                      className="text-sm border rounded px-2 py-1"
                    >
                      <option value="active">Active</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;