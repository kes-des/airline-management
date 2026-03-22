import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getFlightDetails } from '../store/flightSlice';
import { format, parseISO, differenceInMinutes } from 'date-fns';
import { MdFlight, MdAirlineSeatReclineNormal, MdRestaurant, MdWifi, MdPower, MdTv } from 'react-icons/md';
import { HiClock, HiCalendar, HiLocationMarker } from 'react-icons/hi';

const FlightDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedFlight, loading, error } = useSelector((state) => state.flights);

  useEffect(() => {
    if (id) {
      dispatch(getFlightDetails(id));
    }
  }, [dispatch, id]);

  // Mock flight for demo
  const flight = selectedFlight || {
    id: 1,
    flightNumber: 'SW101',
    airlineName: 'SkyWings Airlines',
    departureAirportCode: 'BLR',
    departureAirport: 'Kempegowda International Airport',
    departureCity: 'Bangalore',
    arrivalAirportCode: 'DEL',
    arrivalAirport: 'Indira Gandhi International Airport',
    arrivalCity: 'Delhi',
    departureTime: '2024-01-15T06:00:00',
    arrivalTime: '2024-01-15T08:30:00',
    economyPrice: 4500,
    premiumEconomyPrice: 7500,
    businessPrice: 12000,
    firstClassPrice: 25000,
    stops: 0,
    availableSeats: 45,
    aircraftType: 'Boeing 737-800',
    terminal: 'T1',
    gate: 'A12',
  };

  const departureTime = parseISO(flight.departureTime);
  const arrivalTime = parseISO(flight.arrivalTime);
  const durationMinutes = differenceInMinutes(arrivalTime, departureTime);
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;

  const amenities = [
    { icon: MdWifi, name: 'Wi-Fi', available: true },
    { icon: MdRestaurant, name: 'Meals', available: true },
    { icon: MdTv, name: 'Entertainment', available: true },
    { icon: MdPower, name: 'Power Outlets', available: true },
    { icon: MdAirlineSeatReclineNormal, name: 'Reclining Seats', available: true },
  ];

  const handleBookNow = () => {
    navigate('/booking');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-sky-600 to-sky-700 px-8 py-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <MdFlight className="w-10 h-10 transform rotate-45" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{flight.airlineName}</h1>
                  <p className="text-sky-100">{flight.flightNumber} • {flight.aircraftType}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-sky-200">Starting from</p>
                <p className="text-3xl font-bold">₹{flight.economyPrice?.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Flight Route */}
          <div className="p-8">
            <div className="flex items-center justify-between">
              {/* Departure */}
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-900">
                  {format(departureTime, 'HH:mm')}
                </p>
                <p className="text-lg font-semibold text-sky-600">{flight.departureAirportCode}</p>
                <p className="text-sm text-gray-600">{flight.departureCity}</p>
                <p className="text-xs text-gray-500 mt-1">{flight.departureAirport}</p>
              </div>

              {/* Duration */}
              <div className="flex-1 px-8">
                <div className="relative">
                  <div className="absolute left-0 right-0 top-1/2 h-px bg-gray-300"></div>
                  <div className="relative flex items-center justify-center">
                    <div className="bg-white px-4 flex items-center space-x-2">
                      <HiClock className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 font-medium">{hours}h {minutes}m</span>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">
                  {flight.stops === 0 ? 'Non-stop flight' : `${flight.stops} stop(s)`}
                </p>
              </div>

              {/* Arrival */}
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-900">
                  {format(arrivalTime, 'HH:mm')}
                </p>
                <p className="text-lg font-semibold text-sky-600">{flight.arrivalAirportCode}</p>
                <p className="text-sm text-gray-600">{flight.arrivalCity}</p>
                <p className="text-xs text-gray-500 mt-1">{flight.arrivalAirport}</p>
              </div>
            </div>

            {/* Date & Terminal Info */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-6">
              <div className="flex items-center space-x-3">
                <HiCalendar className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{format(departureTime, 'EEE, dd MMM yyyy')}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HiLocationMarker className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-sm text-gray-500">Terminal</p>
                  <p className="font-medium">{flight.terminal || 'T1'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MdAirlineSeatReclineNormal className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-sm text-gray-500">Available Seats</p>
                  <p className="font-medium">{flight.availableSeats}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fare Options */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Select Your Fare</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Economy', price: flight.economyPrice, color: 'gray', features: ['Standard Seat', '15kg Cabin', 'Snacks'] },
              { name: 'Premium Economy', price: flight.premiumEconomyPrice || flight.economyPrice * 1.5, color: 'blue', features: ['Extra Legroom', '20kg Cabin', 'Meals', 'Priority Boarding'] },
              { name: 'Business', price: flight.businessPrice, color: 'amber', features: ['Lie-flat Seat', '25kg Cabin', 'Premium Meals', 'Lounge Access'] },
              { name: 'First Class', price: flight.firstClassPrice || flight.businessPrice * 2, color: 'purple', features: ['Private Suite', '40kg Cabin', 'Fine Dining', 'VIP Lounge'] },
            ].map((fare, index) => (
              <div key={index} className={`border-2 rounded-xl p-4 hover:border-sky-500 hover:shadow-md transition cursor-pointer`}>
                <h3 className="font-semibold text-gray-900">{fare.name}</h3>
                <p className="text-2xl font-bold text-sky-600 mt-2">₹{fare.price?.toLocaleString()}</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  {fare.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Onboard Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                <amenity.icon className={`w-8 h-8 ${amenity.available ? 'text-sky-600' : 'text-gray-300'}`} />
                <span className="mt-2 text-sm text-gray-700">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Book Now Button */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Price (Economy)</p>
              <p className="text-3xl font-bold text-gray-900">₹{flight.economyPrice?.toLocaleString()}</p>
            </div>
            <button
              onClick={handleBookNow}
              className="bg-sky-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-sky-700 transition"
            >
              Book This Flight
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetailsPage;
