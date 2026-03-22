import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBookings } from '../store/bookingSlice';
import BookingCard from '../components/BookingCard';
import { MdFlight, MdSearch } from 'react-icons/md';
import { HiFilter } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const MyBookingsPage = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(getBookings());
  }, [dispatch]);

  // Mock bookings if empty
  const mockBookings = [
    {
      id: 1,
      pnrNumber: 'SW1A2B3C',
      flightNumber: 'SW101',
      departureCity: 'Bangalore',
      arrivalCity: 'Delhi',
      departureDateTime: '2024-02-15T06:00:00',
      status: 'CONFIRMED',
      totalAmount: 5040,
      passengerCount: 1,
    },
    {
      id: 2,
      pnrNumber: 'SW4D5E6F',
      flightNumber: 'SW202',
      departureCity: 'Mumbai',
      arrivalCity: 'Chennai',
      departureDateTime: '2024-01-20T10:30:00',
      status: 'COMPLETED',
      totalAmount: 3500,
      passengerCount: 2,
    },
    {
      id: 3,
      pnrNumber: 'SW7G8H9I',
      flightNumber: 'SW303',
      departureCity: 'Delhi',
      arrivalCity: 'Kolkata',
      departureDateTime: '2024-01-10T14:00:00',
      status: 'CANCELLED',
      totalAmount: 4200,
      passengerCount: 1,
    },
  ];

  const displayBookings = bookings?.length > 0 ? bookings : mockBookings;

  const filteredBookings = displayBookings.filter((booking) => {
    if (filter !== 'all' && booking.status !== filter) return false;
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        booking.pnrNumber?.toLowerCase().includes(search) ||
        booking.flightNumber?.toLowerCase().includes(search) ||
        booking.departureCity?.toLowerCase().includes(search) ||
        booking.arrivalCity?.toLowerCase().includes(search)
      );
    }
    return true;
  });

  const statusCounts = {
    all: displayBookings.length,
    CONFIRMED: displayBookings.filter((b) => b.status === 'CONFIRMED').length,
    COMPLETED: displayBookings.filter((b) => b.status === 'COMPLETED').length,
    CANCELLED: displayBookings.filter((b) => b.status === 'CANCELLED').length,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-600 mt-1">View and manage your flight bookings</p>
          </div>
          <Link
            to="/"
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-sky-600 text-white rounded-lg font-medium hover:bg-sky-700 transition"
          >
            <MdFlight className="w-5 h-5 mr-2" />
            Book New Flight
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by PNR, flight number, or city..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-2">
              <HiFilter className="w-5 h-5 text-gray-400" />
              {['all', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                    filter === status
                      ? 'bg-sky-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()}
                  <span className="ml-1 text-xs">({statusCounts[status]})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full"></div>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-12 text-center">
            <MdFlight className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Bookings Found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filter !== 'all'
                ? "Try adjusting your search or filters"
                : "You haven't made any flight bookings yet"}
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-sky-600 text-white rounded-lg font-medium hover:bg-sky-700 transition"
            >
              <MdFlight className="w-5 h-5 mr-2" />
              Book Your First Flight
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}

        {/* Retrieve Booking */}
        <div className="mt-12 bg-sky-50 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Retrieve Booking</h3>
          <p className="text-gray-600 text-sm mb-4">
            Can't find your booking? Enter your PNR number and email to retrieve it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="PNR Number"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
            />
            <button className="px-6 py-2 bg-sky-600 text-white rounded-lg font-medium hover:bg-sky-700 transition">
              Retrieve
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;
