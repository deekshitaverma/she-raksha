// pages/SafeSpots.js
import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaShieldAlt, FaHospital, FaFemale, FaSearch, FaStar, FaBuilding, FaUniversity } from 'react-icons/fa';

const SafeSpots = () => {
  const [safeLocations, setSafeLocations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userLocation, setUserLocation] = useState(null);

  // Mock data for safe locations
  const mockSafeLocations = [
    {
      id: 1,
      name: 'Central Police Station',
      type: 'police',
      address: '123 Main Street, City Center',
      distance: '0.8 km',
      rating: 4.8,
      phone: '+1-555-0101',
      hours: '24/7',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
      id: 2,
      name: 'City General Hospital',
      type: 'hospital',
      address: '456 Health Avenue, Medical District',
      distance: '1.2 km',
      rating: 4.6,
      phone: '+1-555-0102',
      hours: '24/7',
      coordinates: { lat: 40.7218, lng: -74.0060 }
    },
    {
      id: 3,
      name: "Women's Shelter Safe Haven",
      type: 'shelter',
      address: '789 Safety Road, Residential Area',
      distance: '2.1 km',
      rating: 4.9,
      phone: '+1-555-0103',
      hours: '24/7',
      coordinates: { lat: 40.7028, lng: -74.0160 }
    },
    {
      id: 4,
      name: 'Downtown Police Outpost',
      type: 'police',
      address: '321 Business Boulevard, Downtown',
      distance: '1.5 km',
      rating: 4.5,
      phone: '+1-555-0104',
      hours: '6:00 AM - 10:00 PM',
      coordinates: { lat: 40.7088, lng: -74.0060 }
    },
    {
      id: 5,
      name: 'Community Women Center',
      type: 'community',
      address: '654 Support Street, Community Area',
      distance: '3.0 km',
      rating: 4.7,
      phone: '+1-555-0105',
      hours: '8:00 AM - 8:00 PM',
      coordinates: { lat: 40.7328, lng: -74.0060 }
    }
  ];

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to a central location if geolocation fails
          setUserLocation({ lat: 40.7128, lng: -74.0060 });
        }
      );
    }

    setSafeLocations(mockSafeLocations);
  }, []);

  const getCategoryIcon = (type) => {
    switch (type) {
      case 'police': return <FaUniversity className="h-5 w-5 text-blue-600" />; // Using University icon for police
      case 'hospital': return <FaHospital className="h-5 w-5 text-red-600" />;
      case 'shelter': return <FaFemale className="h-5 w-5 text-purple-600" />;
      case 'community': return <FaBuilding className="h-5 w-5 text-green-600" />; // Using Building icon for community
      default: return <FaMapMarkerAlt className="h-5 w-5 text-gray-600" />;
    }
  };

  const getCategoryLabel = (type) => {
    switch (type) {
      case 'police': return 'Police Station';
      case 'hospital': return 'Hospital';
      case 'shelter': return "Women's Shelter";
      case 'community': return 'Community Center';
      default: return 'Safe Location';
    }
  };

  const filteredLocations = safeLocations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || location.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDirectionsUrl = (location) => {
    if (!userLocation) return '#';
    return `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${location.coordinates.lat},${location.coordinates.lng}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Safe Spots Near You</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Find verified safe locations including police stations, hospitals, women's shelters, and community centers in your area.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search safe locations..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <select
              className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="police">Police Stations</option>
              <option value="hospital">Hospitals</option>
              <option value="shelter">Women's Shelters</option>
              <option value="community">Community Centers</option>
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg px-4">
              <span className="text-sm font-medium text-gray-700">
                {filteredLocations.length} safe locations found
              </span>
            </div>
          </div>
        </div>

        {/* Safe Locations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredLocations.map((location) => (
            <div key={location.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getCategoryIcon(location.type)}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{location.name}</h3>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {getCategoryLabel(location.type)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FaStar className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-700">{location.rating}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaMapMarkerAlt className="h-4 w-4 mr-2 text-red-500" />
                    <span>{location.address}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Distance:</span>
                      <span className="ml-2 text-green-600">{location.distance}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Hours:</span>
                      <span className="ml-2">{location.hours}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Phone:</span>
                      <span className="ml-2">{location.phone}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Status:</span>
                      <span className="ml-2 text-green-600">Open</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex space-x-3">
                  <a
                    href={getDirectionsUrl(location)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-center py-2 px-4 rounded-lg font-medium transition duration-200"
                  >
                    Get Directions
                  </a>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium transition duration-200">
                    Call Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Safety Tips */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Safety Tips When Visiting Safe Spots</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-800">
            <li>✅ Share your location with trusted contacts</li>
            <li>✅ Save emergency numbers on speed dial</li>
            <li>✅ Be aware of your surroundings</li>
            <li>✅ Trust your instincts</li>
            <li>✅ Keep your phone charged</li>
            <li>✅ Plan your route in advance</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SafeSpots;