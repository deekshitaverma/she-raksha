import React from 'react';

const SOSButton = ({ onSOS }) => {
  return (
    <div className="text-center">
      <button
        onClick={onSOS}
        className="sos-button animate-pulse"
      >
        🆘 EMERGENCY SOS
      </button>
      <p className="mt-2 text-gray-600">Click in case of emergency</p>
    </div>
  );
};

export default SOSButton;