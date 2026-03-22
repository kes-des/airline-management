import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getBookingById, cancelBooking } from '../store/bookingSlice';
import { format, parseISO, differenceInHours } from 'date-fns';
import { MdFlight, MdDownload, MdEmail, MdPrint, MdCancel } from 'react-icons/md';
import { HiTicket, HiCalendar, HiUser, HiLocationMarker, HiArrowLeft } from 'react-icons/hi';

const BookingDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentBooking, loading } = useSelector((state) => state.booking);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    if (id) {
      dispatch(getBookingById(id));
    }
  }, [dispatch, id]);

  // Mock booking data
  const booking = currentBooking || {
    id,
    pnrNumber: 'SW1A2B3C',
    bookingReference: 'BK' + Date.now(),
    status: 'CONFIRMED',
    flightNumber: 'SW101',
    departureAirportCode: 'BLR',
    arrivalAirportCode: 'DEL',
    departureCity: 'Bangalore',
    arrivalCity: 'Delhi',
    departureAirport: 'Kempegowda International Airport',
    arrivalAirport: 'Indira Gandhi International Airport',
    departureDateTime: '2024-02-15T06:00:00',
    arrivalDateTime: '2024-02-15T08:30:00',
    terminal: 'T1',
    gate: 'A12',
    seatClass: 'ECONOMY',
    totalAmount: 5040,
    passengers: [
      { firstName: 'John', lastName: 'Doe', seatNumber: '12A', passengerType: 'ADULT' },
    ],
    payment: {
      method: 'CARD',
      status: 'COMPLETED',
      transactionId: 'TXN123456',
    },
    createdAt: new Date().toISOString(),
  };

  const departureTime = parseISO(booking.departureDateTime);
  const arrivalTime = parseISO(booking.arrivalDateTime);
  const hoursUntilDeparture = differenceInHours(departureTime, new Date());
  const canCancel = hoursUntilDeparture > 24 && booking.status === 'CONFIRMED';

  const handleCancel = async () => {
    await dispatch(cancelBooking({ id: booking.id, reason: cancelReason }));
    setShowCancelModal(false);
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
        {/* Back Button */}
        <button
          onClick={() => navigate('/my-bookings')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <HiArrowLeft className="w-5 h-5 mr-2" />
          Back to My Bookings
        </button>

        {/* Booking Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-sky-600 to-sky-700 px-8 py-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <HiTicket className="w-8 h-8" />
                <div>
                  <p className="text-sm text-sky-200">PNR Number</p>
                  <p className="text-2xl font-bold tracking-wider">{booking.pnrNumber}</p>
                </div>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                booking.status === 'CONFIRMED' ? 'bg-green-500' :
                booking.status === 'CANCELLED' ? 'bg-red-500' : 'bg-blue-500'
              }`}>
                {booking.status}
              </span>
            </div>
          </div>

          <div className="p-8">
            {/* Flight Route */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">
                  {format(departureTime, 'HH:mm')}
                </p>
                <p className="text-xl font-semibold text-sky-600">{booking.departureAirportCode}</p>
                <p className="text-sm text-gray-500">{booking.departureCity}</p>
                <p className="text-xs text-gray-400 mt-1">{booking.departureAirport}</p>
              </div>

              <div className="flex-1 px-6">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-sky-600 rounded-full"></div>
                  <div className="flex-1 h-px bg-sky-300 mx-2 relative">
                    <MdFlight className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-sky-600 transform rotate-90" />
                  </div>
                  <div className="w-3 h-3 bg-sky-600 rounded-full"></div>
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">{booking.flightNumber}</p>
              </div>

              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">
                  {format(arrivalTime, 'HH:mm')}
                </p>
                <p className="text-xl font-semibold text-sky-600">{booking.arrivalAirportCode}</p>
                <p className="text-sm text-gray-500">{booking.arrivalCity}</p>
                <p className="text-xs text-gray-400 mt-1">{booking.arrivalAirport}</p>
              </div>
            </div>

            {/* Flight Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-b">
              <div className="flex items-center space-x-3">
                <HiCalendar className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="font-medium">{format(departureTime, 'dd MMM yyyy')}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HiUser className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Class</p>
                  <p className="font-medium">{booking.seatClass}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HiLocationMarker className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Terminal</p>
                  <p className="font-medium">{booking.terminal}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MdFlight className="w-6 h-6 text-sky-600" />
                <div>
                  <p className="text-xs text-gray-500">Gate</p>
                  <p className="font-medium">{booking.gate || 'TBA'}</p>
                </div>
              </div>
            </div>

            {/* Passengers */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Passengers</h3>
              <div className="space-y-3">
                {booking.passengers?.map((passenger, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                        <HiUser className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="font-medium">{passenger.firstName} {passenger.lastName}</p>
                        <p className="text-sm text-gray-500">{passenger.passengerType}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Seat</p>
                      <p className="font-semibold text-sky-600">{passenger.seatNumber}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Payment Information</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-500">Amount Paid</p>
              <p className="text-xl font-bold text-gray-900">₹{booking.totalAmount?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Method</p>
              <p className="font-medium">{booking.payment?.method || 'Card'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Transaction ID</p>
              <p className="font-medium">{booking.payment?.transactionId || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Status</p>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm font-medium">
                {booking.payment?.status || 'Completed'}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="flex items-center space-x-2 px-6 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">
              <MdDownload className="w-5 h-5" />
              <span>Download E-Ticket</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <MdEmail className="w-5 h-5" />
              <span>Email Ticket</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <MdPrint className="w-5 h-5" />
              <span>Print</span>
            </button>
            {canCancel && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="flex items-center space-x-2 px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition"
              >
                <MdCancel className="w-5 h-5" />
                <span>Cancel Booking</span>
              </button>
            )}
          </div>
        </div>

        {/* Cancel Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cancel Booking</h3>
              <p className="text-gray-600 mb-4">
                Are you sure you want to cancel this booking? This action cannot be undone.
              </p>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Please provide a reason for cancellation..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4"
                rows={3}
              />
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Keep Booking
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Confirm Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingDetailsPage;
