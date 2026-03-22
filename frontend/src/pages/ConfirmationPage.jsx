import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getBookingById, resetBooking } from '../store/bookingSlice';
import { format, parseISO } from 'date-fns';
import { MdFlight, MdCheckCircle, MdDownload, MdEmail, MdShare } from 'react-icons/md';
import { HiTicket, HiCalendar, HiUser, HiLocationMarker } from 'react-icons/hi';

const ConfirmationPage = () => {
  const { bookingId } = useParams();
  const dispatch = useDispatch();
  const { currentBooking, passengers } = useSelector((state) => state.booking);
  const { selectedFlight } = useSelector((state) => state.flights);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    if (bookingId) {
      dispatch(getBookingById(bookingId));
    }
    
    // Hide confetti after animation
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, [dispatch, bookingId]);

  // Mock data
  const booking = currentBooking || {
    id: bookingId,
    pnrNumber: 'SW' + Math.random().toString(36).substring(2, 8).toUpperCase(),
    bookingReference: 'BK' + Date.now(),
    status: 'CONFIRMED',
    totalAmount: 5040,
    createdAt: new Date().toISOString(),
  };

  const flight = selectedFlight || {
    flightNumber: 'SW101',
    departureAirportCode: 'BLR',
    arrivalAirportCode: 'DEL',
    departureCity: 'Bangalore',
    arrivalCity: 'Delhi',
    departureTime: '2024-01-15T06:00:00',
    arrivalTime: '2024-01-15T08:30:00',
    terminal: 'T1',
    gate: 'A12',
  };

  const passengerList = passengers?.length > 0 ? passengers : [
    { firstName: 'Guest', lastName: 'User', seatNumber: '12A' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                backgroundColor: ['#0ea5e9', '#22c55e', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 4)],
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MdCheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">
            Your flight has been successfully booked. A confirmation email has been sent to your email address.
          </p>
        </div>

        {/* Booking Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          {/* Ticket Header */}
          <div className="bg-gradient-to-r from-sky-600 to-sky-700 px-8 py-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <HiTicket className="w-8 h-8" />
                <div>
                  <p className="text-sm text-sky-200">Booking Reference</p>
                  <p className="text-2xl font-bold tracking-wider">{booking.pnrNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-green-500 rounded-full text-sm font-medium">
                  {booking.status}
                </span>
              </div>
            </div>
          </div>

          {/* Flight Info */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              {/* Departure */}
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">
                  {format(parseISO(flight.departureTime), 'HH:mm')}
                </p>
                <p className="text-xl font-semibold text-sky-600">{flight.departureAirportCode}</p>
                <p className="text-sm text-gray-500">{flight.departureCity}</p>
              </div>

              {/* Flight Line */}
              <div className="flex-1 px-6">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-sky-600 rounded-full"></div>
                  <div className="flex-1 h-px bg-sky-300 mx-2 relative">
                    <MdFlight className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-sky-600 transform rotate-90" />
                  </div>
                  <div className="w-3 h-3 bg-sky-600 rounded-full"></div>
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">{flight.flightNumber}</p>
              </div>

              {/* Arrival */}
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">
                  {format(parseISO(flight.arrivalTime), 'HH:mm')}
                </p>
                <p className="text-xl font-semibold text-sky-600">{flight.arrivalAirportCode}</p>
                <p className="text-sm text-gray-500">{flight.arrivalCity}</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-b">
              <div className="flex items-center space-x-3">
                <HiCalendar className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="font-medium">{format(parseISO(flight.departureTime), 'dd MMM yyyy')}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HiUser className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Passengers</p>
                  <p className="font-medium">{passengerList.length}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HiLocationMarker className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Terminal</p>
                  <p className="font-medium">{flight.terminal}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MdFlight className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Gate</p>
                  <p className="font-medium">{flight.gate || 'TBA'}</p>
                </div>
              </div>
            </div>

            {/* Passengers */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Passengers</h3>
              <div className="space-y-3">
                {passengerList.map((passenger, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                        <HiUser className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="font-medium">{passenger.firstName} {passenger.lastName}</p>
                        <p className="text-sm text-gray-500">Adult</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Seat</p>
                      <p className="font-semibold text-sky-600">{passenger.seatNumber || '12A'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="bg-gray-50 px-8 py-4 flex flex-wrap gap-3 justify-center">
            <button className="flex items-center space-x-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">
              <MdDownload className="w-5 h-5" />
              <span>Download Ticket</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
              <MdEmail className="w-5 h-5" />
              <span>Email Ticket</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
              <MdShare className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Important Info */}
        <div className="bg-amber-50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-amber-800 mb-2">Important Information</h3>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Please arrive at the airport at least 2 hours before departure</li>
            <li>• Carry a valid government-issued photo ID</li>
            <li>• Web check-in opens 48 hours before departure</li>
            <li>• Contact airline for any changes or cancellations</li>
          </ul>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center space-x-4">
          <Link
            to="/my-bookings"
            className="px-6 py-3 bg-sky-600 text-white rounded-lg font-medium hover:bg-sky-700 transition"
          >
            View All Bookings
          </Link>
          <Link
            to="/"
            className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
          >
            Book Another Flight
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
      `}</style>
    </div>
  );
};

export default ConfirmationPage;
