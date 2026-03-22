import React from 'react';
import { format, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { MdFlight } from 'react-icons/md';
import { HiCalendar, HiUsers, HiTicket } from 'react-icons/hi';

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  COMPLETED: 'bg-blue-100 text-blue-800',
  CHECKED_IN: 'bg-purple-100 text-purple-800',
};

const BookingCard = ({ booking }) => {
  const departureDate = booking.departureDateTime
    ? parseISO(booking.departureDateTime)
    : null;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-600 to-sky-700 px-6 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HiTicket className="w-5 h-5" />
            <span className="font-semibold">PNR: {booking.pnrNumber || booking.bookingReference}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status] || 'bg-gray-100 text-gray-800'}`}>
            {booking.status}
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Flight Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
              <MdFlight className="w-6 h-6 text-sky-600 transform rotate-45" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {booking.departureCity} → {booking.arrivalCity}
              </p>
              <p className="text-sm text-gray-500">
                {booking.flightNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <HiCalendar className="w-5 h-5" />
            <span className="text-sm">
              {departureDate ? format(departureDate, 'EEE, dd MMM yyyy') : 'N/A'}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <HiUsers className="w-5 h-5" />
            <span className="text-sm">
              {booking.passengerCount || booking.passengers?.length || 1} Passenger(s)
            </span>
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-xl font-bold text-gray-900">
              ₹{booking.totalAmount?.toLocaleString() || '0'}
            </p>
          </div>
          <Link
            to={`/bookings/${booking.id}`}
            className="bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
