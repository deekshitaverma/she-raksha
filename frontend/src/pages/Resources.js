import React from 'react';

const Resources = () => {
  const safetyTips = [
    "Always share your live location with trusted contacts",
    "Keep emergency numbers on speed dial",
    "Be aware of your surroundings",
    "Trust your instincts - if something feels wrong, it probably is",
    "Learn basic self-defense techniques"
  ];

  const emergencyContacts = [
    { name: "Police", number: "100" },
    { name: "Women Helpline", number: "1091" },
    { name: "Ambulance", number: "102" },
    { name: "Fire Department", number: "101" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Safety Resources</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-red-600">Emergency Contacts</h2>
          <div className="space-y-3">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium">{contact.name}</span>
                <span className="text-red-600 font-bold">{contact.number}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-red-600">Safety Tips</h2>
          <ul className="space-y-2">
            {safetyTips.map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-red-600">Self-Defense Resources</h2>
        <p className="text-gray-700 mb-4">
          Knowledge is power. Here are some resources to help you stay safe:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Basic self-defense workshops in your area</li>
          <li>Online safety courses and tutorials</li>
          <li>Legal rights and support services</li>
          <li>Community safety programs</li>
        </ul>
      </div>
    </div>
  );
};

export default Resources;