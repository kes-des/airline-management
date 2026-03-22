import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getBookings } from '../store/bookingSlice';
import { format, parseISO, isAfter } from 'date-fns';
import { MdFlight, MdSearch, MdAdd } from 'react-icons/md';
import { HiTicket, HiCalendar, HiClock, HiCurrencyRupee } from 'react-icons/hi';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { bookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(getBookings());
  }, [dispatch]);

  // Mock data
  const upcomingBookings = bookings?.filter(
    (b) => b.status === 'CONFIRMED' && isAfter(parseISO(b.departureDateTime), new Date())
  ) || [];

  const recentBookings = bookings?.slice(0, 3) || [];

  const stats = [
    { label: 'Total Bookings', value: bookings?.length || 0, icon: HiTicket, color: 'sky' },
    { label: 'Upcoming Trips', value: upcomingBookings.length, icon: HiCalendar, color: 'green' },
    { label: 'Miles Earned', value: '12,450', icon: MdFlight, color: 'purple' },
    { label: 'Total Spent', value: '₹45,200', icon: HiCurrencyRupee, color: 'amber' },
  ];

  const quickActions = [
    { label: 'Search Flights', icon: MdSearch, to: '/search', color: 'sky' },
    { label: 'My Bookings', icon: HiTicket, to: '/my-bookings', color: 'green' },
    { label: 'Book New Flight', icon: MdAdd, to: '/', color: 'purple' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName || 'Traveler'}! ✈️
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your travel plans
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow p-6">
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Trip */}
            {upcomingBookings.length > 0 && (
              <div className="bg-gradient-to-r from-sky-600 to-sky-700 rounded-2xl p-6 text-white">
                <h2 className="text-lg font-semibold mb-4">Your Next Trip</h2>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold">
                        {upcomingBookings[0].departureCity} → {upcomingBookings[0].arrivalCity}
                      </p>
                      <p className="text-sky-200">{upcomingBookings[0].flightNumber}</p>
                    </div>
                    <MdFlight className="w-12 h-12 opacity-50 transform rotate-45" />
                  </div>
                  <div className="flex items-center space-x-6 mt-4">
                    <div className="flex items-center space-x-2">
                      <HiCalendar className="w-5 h-5" />
                      <span>
                        {upcomingBookings[0].departureDateTime
                          ? format(parseISO(upcomingBookings[0].departureDateTime), 'dd MMM yyyy')
                          : 'TBA'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <HiClock className="w-5 h-5" />
                      <span>
                        {upcomingBookings[0].departureDateTime
                          ? format(parseISO(upcomingBookings[0].departureDateTime), 'HH:mm')
                          : 'TBA'}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/bookings/${upcomingBookings[0].id}`}
                    className="mt-4 inline-block bg-white text-sky-600 px-4 py-2 rounded-lg font-medium hover:bg-sky-50 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            )}

            {/* Recent Bookings */}
            <div className="bg-white rounded-xl shadow">
              <div className="p-6 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
                <Link to="/my-bookings" className="text-sky-600 text-sm font-medium hover:underline">
                  View All
                </Link>
              </div>
              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin w-8 h-8 border-4 border-sky-600 border-t-transparent rounded-full mx-auto"></div>
                </div>
              ) : recentBookings.length === 0 ? (
                <div className="p-12 text-center">
                  <MdFlight className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No bookings yet</p>
                  <Link to="/" className="text-sky-600 font-medium hover:underline mt-2 inline-block">
                    Book your first flight
                  </Link>
                </div>
              ) : (
                <div className="divide-y">
                  {recentBookings.map((booking, index) => (
                    <Link
                      key={index}
                      to={`/bookings/${booking.id}`}
                      className="p-4 flex items-center justify-between hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center">
                          <MdFlight className="w-6 h-6 text-sky-600 transform rotate-45" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {booking.departureCity || 'BLR'} → {booking.arrivalCity || 'DEL'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {booking.departureDateTime
                              ? format(parseISO(booking.departureDateTime), 'dd MMM yyyy')
                              : 'Date TBA'}
                          </p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'CANCELLED'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.to}
                    className={`flex items-center space-x-3 p-4 rounded-lg bg-${action.color}-50 hover:bg-${action.color}-100 transition`}
                  >
                    <action.icon className={`w-6 h-6 text-${action.color}-600`} />
                    <span className="font-medium text-gray-900">{action.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* User Profile Card */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">
                    {user?.firstName?.charAt(0) || 'U'}{user?.lastName?.charAt(0) || ''}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                      Gold Member
                    </span>
                  </div>
                </div>
                <Link
                  to="/profile"
                  className="mt-4 inline-block text-sky-600 text-sm font-medium hover:underline"
                >
                  Edit Profile
                </Link>
              </div>
            </div>

            {/* Promo Banner */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Special Offer! 🎉</h3>
              <p className="text-sm text-purple-100 mb-4">
                Get 20% off on your next international booking
              </p>
              <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-purple-50 transition">
                Use Code: FLY20
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
