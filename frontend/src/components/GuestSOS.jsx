import React from 'react';
import axios from 'axios';

const GuestSOS = () => {

  const sendGuestSOS = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported on this device');
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const res = await axios.post('http://localhost:5000/api/alerts/sos', {
          coordinates: { lat: latitude, lng: longitude },
          address: 'Guest Alert' // optional
        });

        alert('SOS alert sent! Help is on the way.');
      } catch (err) {
        console.error(err);
        alert('Failed to send SOS. Try again.');
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <button
        onClick={sendGuestSOS}
        className="bg-red-600 text-white px-8 py-6 rounded-full text-2xl font-bold shadow-lg hover:bg-red-700"
      >
        SOS
      </button>
    </div>
  );
};

export default GuestSOS;
