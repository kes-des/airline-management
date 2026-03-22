import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectFlight, clearSelection } from '../store/flightSlice';
import FlightCard from '../components/FlightCard';
import { HiFilter, HiSortAscending, HiX } from 'react-icons/hi';
import { MdFlight } from 'react-icons/md';
import { format } from 'date-fns';

const SearchResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { searchResults, selectedFlight, loading, searchParams } = useSelector((state) => state.flights);

  const [filters, setFilters] = useState({
    stops: 'all',
    priceRange: [0, 50000],
    airlines: [],
    departureTime: 'all',
  });
  const [sortBy, setSortBy] = useState('price');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data if no results
  const mockFlights = [
    {
      id: 1,
      flightNumber: 'SW101',
      airlineName: 'SkyWings',
      departureAirportCode: searchParams?.originCode || 'BLR',
      arrivalAirportCode: searchParams?.destinationCode || 'DEL',
      departureCity: 'Bangalore',
      arrivalCity: 'Delhi',
      departureTime: '2024-01-15T06:00:00',
      arrivalTime: '2024-01-15T08:30:00',
      economyPrice: 4500,
      businessPrice: 12000,
      stops: 0,
      availableSeats: 45,
    },
    {
      id: 2,
      flightNumber: 'SW202',
      airlineName: 'SkyWings',
      departureAirportCode: searchParams?.originCode || 'BLR',
      arrivalAirportCode: searchParams?.destinationCode || 'DEL',
      departureCity: 'Bangalore',
      arrivalCity: 'Delhi',
      departureTime: '2024-01-15T10:30:00',
      arrivalTime: '2024-01-15T13:00:00',
      economyPrice: 5200,
      businessPrice: 14000,
      stops: 0,
      availableSeats: 32,
    },
    {
      id: 3,
      flightNumber: 'SW303',
      airlineName: 'SkyWings',
      departureAirportCode: searchParams?.originCode || 'BLR',
      arrivalAirportCode: searchParams?.destinationCode || 'DEL',
      departureCity: 'Bangalore',
      arrivalCity: 'Delhi',
      departureTime: '2024-01-15T14:15:00',
      arrivalTime: '2024-01-15T17:45:00',
      economyPrice: 3800,
      businessPrice: 10500,
      stops: 1,
      availableSeats: 18,
    },
    {
      id: 4,
      flightNumber: 'SW404',
      airlineName: 'SkyWings',
      departureAirportCode: searchParams?.originCode || 'BLR',
      arrivalAirportCode: searchParams?.destinationCode || 'DEL',
      departureCity: 'Bangalore',
      arrivalCity: 'Delhi',
      departureTime: '2024-01-15T19:00:00',
      arrivalTime: '2024-01-15T21:30:00',
      economyPrice: 4100,
      businessPrice: 11000,
      stops: 0,
      availableSeats: 56,
    },
  ];

  const flights = searchResults?.outboundFlights || mockFlights;

  const handleSelectFlight = (flight) => {
    dispatch(selectFlight(flight));
  };

  const handleContinue = () => {
    if (selectedFlight) {
      navigate('/booking');
    }
  };

  // Filter and sort flights
  const filteredFlights = flights
    .filter((flight) => {
      if (filters.stops !== 'all' && flight.stops !== parseInt(filters.stops)) return false;
      if (flight.economyPrice < filters.priceRange[0] || flight.economyPrice > filters.priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.economyPrice - b.economyPrice;
        case 'duration': return 0; // Would need duration calculation
        case 'departure': return new Date(a.departureTime) - new Date(b.departureTime);
        default: return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <MdFlight className="w-6 h-6 mr-2 text-sky-600 transform rotate-45" />
                {searchParams?.originCode || 'BLR'} → {searchParams?.destinationCode || 'DEL'}
              </h1>
              <p className="text-gray-600 mt-1">
                {searchParams?.departureDate
                  ? format(new Date(searchParams.departureDate), 'EEE, dd MMM yyyy')
                  : 'Select Date'} 
                {' • '}
                {searchParams?.passengers || 1} Passenger(s)
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="mt-4 md:mt-0 text-sky-600 hover:text-sky-700 font-medium"
            >
              Modify Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl shadow p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 flex items-center">
                  <HiFilter className="w-5 h-5 mr-2" />
                  Filters
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-gray-500"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>

              {/* Stops Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Stops</h4>
                <div className="space-y-2">
                  {['all', '0', '1', '2'].map((value) => (
                    <label key={value} className="flex items-center">
                      <input
                        type="radio"
                        name="stops"
                        value={value}
                        checked={filters.stops === value}
                        onChange={(e) => setFilters({ ...filters, stops: e.target.value })}
                        className="w-4 h-4 text-sky-600"
                      />
                      <span className="ml-2 text-sm text-gray-600">
                        {value === 'all' ? 'Any' : value === '0' ? 'Non-stop' : `${value} stop(s)`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Price Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
                </h4>
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="500"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters({ ...filters, priceRange: [0, parseInt(e.target.value)] })}
                  className="w-full"
                />
              </div>

              {/* Departure Time */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Departure Time</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'morning', label: '6AM-12PM' },
                    { value: 'afternoon', label: '12PM-6PM' },
                    { value: 'evening', label: '6PM-12AM' },
                    { value: 'night', label: '12AM-6AM' },
                  ].map((time) => (
                    <button
                      key={time.value}
                      onClick={() => setFilters({ ...filters, departureTime: time.value })}
                      className={`px-3 py-2 text-xs rounded border ${
                        filters.departureTime === time.value
                          ? 'bg-sky-100 border-sky-500 text-sky-700'
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {time.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-xl shadow p-4 mb-4 flex items-center justify-between">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center text-gray-700"
              >
                <HiFilter className="w-5 h-5 mr-1" />
                Filters
              </button>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">{filteredFlights.length} flights found</span>
                <div className="flex items-center space-x-2">
                  <HiSortAscending className="w-4 h-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border-none focus:ring-0 text-gray-700"
                  >
                    <option value="price">Price: Low to High</option>
                    <option value="departure">Departure Time</option>
                    <option value="duration">Duration</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Flight List */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full"></div>
              </div>
            ) : filteredFlights.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-12 text-center">
                <MdFlight className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Flights Found</h3>
                <p className="text-gray-600">Try adjusting your filters or search criteria</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFlights.map((flight) => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    onSelect={handleSelectFlight}
                    selected={selectedFlight?.id === flight.id}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      {selectedFlight && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t p-4 z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Selected Flight</p>
              <p className="font-semibold text-gray-900">
                {selectedFlight.flightNumber} • ₹{selectedFlight.economyPrice?.toLocaleString()}
              </p>
            </div>
            <button
              onClick={handleContinue}
              className="bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sky-700 transition"
            >
              Continue to Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResultsPage;
