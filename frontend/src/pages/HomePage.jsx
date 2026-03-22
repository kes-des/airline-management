import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { searchFlights } from '../store/flightSlice';
import { MdFlight, MdSwapHoriz, MdDateRange, MdPerson, MdSearch } from 'react-icons/md';
import { HiLocationMarker, HiShieldCheck, HiClock, HiCurrencyRupee } from 'react-icons/hi';

const popularDestinations = [
  { city: 'Mumbai', code: 'BOM', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400' },
  { city: 'Delhi', code: 'DEL', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400' },
  { city: 'Bangalore', code: 'BLR', image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400' },
  { city: 'Chennai', code: 'MAA', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
];

const features = [
  { icon: HiShieldCheck, title: 'Secure Booking', description: 'Your transactions are protected with bank-grade security' },
  { icon: HiClock, title: '24/7 Support', description: 'Round-the-clock customer support for all your queries' },
  { icon: HiCurrencyRupee, title: 'Best Prices', description: 'Guaranteed lowest fares with no hidden charges' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tripType, setTripType] = useState('oneWay');
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    seatClass: 'ECONOMY',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwap = () => {
    setFormData((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const searchParams = {
      originCode: formData.origin,
      destinationCode: formData.destination,
      departureDate: formData.departureDate,
      returnDate: tripType === 'roundTrip' ? formData.returnDate : null,
      passengers: parseInt(formData.passengers),
      seatClass: formData.seatClass,
    };
    dispatch(searchFlights(searchParams));
    navigate('/search', { state: searchParams });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-600 via-sky-700 to-sky-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-20 h-20 border border-white/20 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 border border-white/10 rounded-full animate-pulse delay-700"></div>
          <MdFlight className="absolute top-1/4 right-1/4 w-16 h-16 text-white/10 transform rotate-45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Book Your Flight Today
            </h1>
            <p className="text-xl text-sky-100 max-w-2xl mx-auto">
              Discover amazing destinations and book your next adventure with ease.
              Best prices guaranteed.
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto">
            {/* Trip Type Toggle */}
            <div className="flex space-x-4 mb-6">
              {['oneWay', 'roundTrip'].map((type) => (
                <button
                  key={type}
                  onClick={() => setTripType(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    tripType === type
                      ? 'bg-sky-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'oneWay' ? 'One Way' : 'Round Trip'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Origin */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                  <div className="relative">
                    <HiLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="origin"
                      value={formData.origin}
                      onChange={handleChange}
                      placeholder="City or Airport"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                      required
                    />
                  </div>
                </div>

                {/* Swap Button */}
                <button
                  type="button"
                  onClick={handleSwap}
                  className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-10 h-10 bg-sky-100 rounded-full items-center justify-center hover:bg-sky-200 transition z-10"
                >
                  <MdSwapHoriz className="w-6 h-6 text-sky-600" />
                </button>

                {/* Destination */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                  <div className="relative">
                    <HiLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      placeholder="City or Airport"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                      required
                    />
                  </div>
                </div>

                {/* Departure Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
                  <div className="relative">
                    <MdDateRange className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      name="departureDate"
                      value={formData.departureDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                      required
                    />
                  </div>
                </div>

                {/* Return Date */}
                {tripType === 'roundTrip' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Return</label>
                    <div className="relative">
                      <MdDateRange className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        name="returnDate"
                        value={formData.returnDate}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                        required
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {/* Passengers */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
                  <div className="relative">
                    <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      name="passengers"
                      value={formData.passengers}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                        <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Class */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <select
                    name="seatClass"
                    value={formData.seatClass}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-900"
                  >
                    <option value="ECONOMY">Economy</option>
                    <option value="PREMIUM_ECONOMY">Premium Economy</option>
                    <option value="BUSINESS">Business</option>
                    <option value="FIRST">First Class</option>
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-sky-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-sky-700 transition flex items-center justify-center space-x-2"
                  >
                    <MdSearch className="w-5 h-5" />
                    <span>Search Flights</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-sky-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Popular Destinations</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Explore our most booked destinations with great deals and amazing experiences waiting for you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDestinations.map((dest, index) => (
              <div
                key={index}
                onClick={() => setFormData((prev) => ({ ...prev, destination: dest.code }))}
                className="relative rounded-xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={dest.image}
                  alt={dest.city}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-2xl font-bold">{dest.city}</p>
                  <p className="text-sky-300">{dest.code}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Take Off?</h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            Join millions of happy travelers who book their flights with SkyWings.
            Sign up today and get exclusive deals!
          </p>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-sky-50 transition"
          >
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
