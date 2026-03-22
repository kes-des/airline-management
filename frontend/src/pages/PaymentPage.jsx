import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { initiatePayment, confirmPayment } from '../store/bookingSlice';
import { format, parseISO } from 'date-fns';
import { MdFlight, MdCreditCard, MdAccountBalance, MdPhoneAndroid, MdLock } from 'react-icons/md';
import { HiArrowLeft, HiCheckCircle } from 'react-icons/hi';

const PaymentPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedFlight } = useSelector((state) => state.flights);
  const { currentBooking, passengers, seatClass, loading, error } = useSelector((state) => state.booking);

  const [paymentMethod, setPaymentMethod] = useState('CARD');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    cvv: '',
  });
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);

  // Mock flight
  const flight = selectedFlight || {
    id: 1,
    flightNumber: 'SW101',
    departureAirportCode: 'BLR',
    arrivalAirportCode: 'DEL',
    departureTime: '2024-01-15T06:00:00',
    economyPrice: 4500,
  };

  const passengerCount = passengers?.length || 1;
  const basePrice = flight.economyPrice * passengerCount;
  const taxes = Math.round(basePrice * 0.12);
  const totalAmount = basePrice + taxes;

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async () => {
    setProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const paymentData = {
      bookingId: currentBooking?.id || 1,
      amount: totalAmount,
      paymentMethod,
      currency: 'INR',
    };

    try {
      await dispatch(initiatePayment(paymentData));
      await dispatch(confirmPayment({
        transactionId: 'TXN' + Date.now(),
        gatewayResponse: { status: 'SUCCESS' },
      }));
      
      navigate(`/confirmation/${currentBooking?.id || 1}`);
    } catch (err) {
      setProcessing(false);
    }
  };

  const paymentMethods = [
    { id: 'CARD', name: 'Credit/Debit Card', icon: MdCreditCard },
    { id: 'UPI', name: 'UPI', icon: MdPhoneAndroid },
    { id: 'NET_BANKING', name: 'Net Banking', icon: MdAccountBalance },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <HiArrowLeft className="w-5 h-5 mr-2" />
            Back to booking
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Secure Payment</h1>
          <p className="text-gray-600">Complete your booking by making the payment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Select Payment Method</h2>
              <div className="grid grid-cols-3 gap-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-xl border-2 transition flex flex-col items-center ${
                      paymentMethod === method.id
                        ? 'border-sky-500 bg-sky-50'
                        : 'border-gray-200 hover:border-sky-300'
                    }`}
                  >
                    <method.icon className={`w-8 h-8 ${
                      paymentMethod === method.id ? 'text-sky-600' : 'text-gray-400'
                    }`} />
                    <span className="mt-2 text-sm font-medium">{method.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card Details */}
            {paymentMethod === 'CARD' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Card Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={cardDetails.cardNumber}
                      onChange={handleCardChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Holder Name
                    </label>
                    <input
                      type="text"
                      name="cardHolder"
                      value={cardDetails.cardHolder}
                      onChange={handleCardChange}
                      placeholder="JOHN DOE"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        value={cardDetails.expiry}
                        onChange={handleCardChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        name="cvv"
                        value={cardDetails.cvv}
                        onChange={handleCardChange}
                        placeholder="***"
                        maxLength="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* UPI */}
            {paymentMethod === 'UPI' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold mb-4">UPI Payment</h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="mt-4 flex items-center justify-center space-x-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-8" />
                </div>
              </div>
            )}

            {/* Net Banking */}
            {paymentMethod === 'NET_BANKING' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Select Your Bank</h2>
                <div className="grid grid-cols-2 gap-4">
                  {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'Other'].map((bank) => (
                    <button
                      key={bank}
                      className="p-4 border rounded-lg hover:border-sky-500 hover:bg-sky-50 transition"
                    >
                      {bank}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Security Notice */}
            <div className="bg-green-50 rounded-xl p-4 flex items-center space-x-3">
              <MdLock className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Your payment is secure</p>
                <p className="text-sm text-green-600">
                  All transactions are encrypted with SSL/TLS technology
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

              {/* Flight Info */}
              <div className="border-b pb-4 mb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <MdFlight className="w-6 h-6 text-sky-600 transform rotate-45" />
                  <div>
                    <p className="font-medium">{flight.flightNumber}</p>
                    <p className="text-sm text-gray-500">
                      {flight.departureAirportCode} → {flight.arrivalAirportCode}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  {format(parseISO(flight.departureTime), 'EEE, dd MMM yyyy')}
                </p>
              </div>

              {/* Passengers */}
              <div className="border-b pb-4 mb-4">
                <p className="text-sm text-gray-600">
                  {passengerCount} Passenger(s) • {seatClass?.replace('_', ' ') || 'Economy'}
                </p>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare</span>
                  <span>₹{basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span>₹{taxes.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Payable</span>
                  <span className="text-2xl font-bold text-sky-600">
                    ₹{totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={processing || loading}
                className="w-full bg-sky-600 text-white py-4 rounded-xl font-semibold hover:bg-sky-700 transition disabled:opacity-50 flex items-center justify-center"
              >
                {processing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <MdLock className="w-5 h-5 mr-2" />
                    Pay ₹{totalAmount.toLocaleString()}
                  </>
                )}
              </button>

              {error && (
                <p className="mt-4 text-red-500 text-sm text-center">{error}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
