import React from 'react';

const LocationMap = ({ location }) => {
  const mapUrl = location 
    ? `https://maps.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`
    : '';

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Your Current Location</h3>
      {location ? (
        <div className="map-container">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src={mapUrl}
            title="Current Location"
          >
          </iframe>
        </div>
      ) : (
        <p className="text-gray-600">Getting your location...</p>
      )}
    </div>
  );
};

export default LocationMap;