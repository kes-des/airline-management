import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setPassengers, setSeatClass, createBooking } from '../store/bookingSlice';
import PassengerForm from '../components/PassengerForm';
import SeatMap from '../components/SeatMap';
import { format, parseISO } from 'date-fns';
import { MdFlight, MdPerson, MdEventSeat, MdPayment } from 'react-icons/md';
import { HiArrowLeft, HiArrowRight, HiPlus, HiMinus } from 'react-icons/hi';

const BookingPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedFlight, searchParams } = useSelector((state) => state.flights);
  const { loading, error, step, seatClass } = useSelector((state) => state.booking);
  const { user } = useSelector((state) => state.auth);

  const [passengers, setLocalPassengers] = useState([
    {
      title: '',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      dateOfBirth: '',
      gender: '',
      passengerType: 'ADULT',
      nationality: 'Indian',
    },
  ]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);

  // Mock flight if none selected
  const flight = selectedFlight || {
    id: 1,
    flightNumber: 'SW101',
    airlineName: 'SkyWings',
    departureAirportCode: 'BLR',
    arrivalAirportCode: 'DEL',
    departureCity: 'Bangalore',
    arrivalCity: 'Delhi',
    departureTime: '2024-01-15T06:00:00',
    arrivalTime: '2024-01-15T08:30:00',
    economyPrice: 4500,
    businessPrice: 12000,
  };

  const getPrice = () => {
    switch (seatClass) {
      case 'BUSINESS': return flight.businessPrice || flight.economyPrice * 2.5;
      case 'FIRST': return flight.firstClassPrice || flight.economyPrice * 5;
      case 'PREMIUM_ECONOMY': return flight.premiumEconomyPrice || flight.economyPrice * 1.5;
      default: return flight.economyPrice;
    }
  };

  const totalPrice = getPrice() * passengers.length;

  const addPassenger = () => {
    if (passengers.length < 9) {
      setLocalPassengers([
        ...passengers,
        {
          title: '',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          dateOfBirth: '',
          gender: '',
          passengerType: 'ADULT',
          nationality: 'Indian',
        },
      ]);
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      setLocalPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const handlePassengerChange = useCallback((index, data) => {
    setLocalPassengers((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], ...data };
      return updated;
    });
  }, []);

  const handleSeatSelect = (seat) => {
    if (selectedSeats.includes(seat.seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat.seatNumber));
    } else if (selectedSeats.length < passengers.length) {
      setSelectedSeats([...selectedSeats, seat.seatNumber]);
    }
  };

  const handleContinue = async () => {
    if (currentStep === 1) {
      // Validate passengers
      const isValid = passengers.every(
        (p) => p.firstName && p.lastName && p.dateOfBirth && p.gender && p.title
      );
      if (!isValid) {
        alert('Please fill in all required fields for all passengers');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (selectedSeats.length !== passengers.length) {
        alert(`Please select ${passengers.length} seat(s)`);
        return;
      }
      
      // Create booking
      const bookingData = {
        flightId: flight.id,
        seatClass,
        passengers: passengers.map((p, index) => ({
          ...p,
          seatNumber: selectedSeats[index],
        })),
      };

      dispatch(setPassengers(passengers));
      dispatch(createBooking(bookingData));
      navigate('/payment');
    }
  };

  const steps = [
    { number: 1, title: 'Passenger Details', icon: MdPerson },
    { number: 2, title: 'Seat Selection', icon: MdEventSeat },
    { number: 3, title: 'Payment', icon: MdPayment },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((s, index) => (
              <React.Fragment key={s.number}>
                <div className={`flex items-center ${currentStep >= s.number ? 'text-sky-600' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= s.number ? 'bg-sky-600 text-white' : 'bg-gray-200'
                  }`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="ml-2 hidden sm:inline font-medium">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-4 rounded ${
                    currentStep > s.number ? 'bg-sky-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {currentStep === 1 && (
              <>
                {/* Class Selection */}
                <div className="bg-white rounded-xl shadow p-6">
                  <h2 className="text-lg font-semibold mb-4">Select Class</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'].map((cls) => (
                      <button
                        key={cls}
                        onClick={() => dispatch(setSeatClass(cls))}
                        className={`p-4 rounded-lg border-2 transition ${
                          seatClass === cls
                            ? 'border-sky-500 bg-sky-50'
                            : 'border-gray-200 hover:border-sky-300'
                        }`}
                      >
                        <p className="font-medium text-sm">{cls.replace('_', ' ')}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Passenger Forms */}
                <div className="space-y-4">
                  {passengers.map((passenger, index) => (
                    <div key={index} className="relative">
                      <PassengerForm
                        index={index}
                        defaultValues={passenger}
                        onChange={handlePassengerChange}
                      />
                      {passengers.length > 1 && (
                        <button
                          onClick={() => removePassenger(index)}
                          className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                        >
                          <HiMinus className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}

                  {passengers.length < 9 && (
                    <button
                      onClick={addPassenger}
                      className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-sky-500 hover:text-sky-600 transition flex items-center justify-center"
                    >
                      <HiPlus className="w-5 h-5 mr-2" />
                      Add Another Passenger
                    </button>
                  )}
                </div>
              </>
            )}

            {currentStep === 2 && (
              <div>
                <div className="bg-white rounded-xl shadow p-6 mb-4">
                  <h2 className="text-lg font-semibold mb-2">Select Seats</h2>
                  <p className="text-gray-600 text-sm">
                    Please select {passengers.length} seat(s) for your journey.
                    Selected: {selectedSeats.length}/{passengers.length}
                  </p>
                </div>
                <SeatMap
                  onSeatSelect={handleSeatSelect}
                  selectedSeats={selectedSeats}
                />
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>

              {/* Flight Info */}
              <div className="border-b pb-4 mb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <MdFlight className="w-6 h-6 text-sky-600 transform rotate-45" />
                  <div>
                    <p className="font-medium">{flight.flightNumber}</p>
                    <p className="text-sm text-gray-500">{flight.airlineName}</p>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="font-semibold">{flight.departureAirportCode}</p>
                    <p className="text-gray-500">{format(parseISO(flight.departureTime), 'HH:mm')}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400">→</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{flight.arrivalAirportCode}</p>
                    <p className="text-gray-500">{format(parseISO(flight.arrivalTime), 'HH:mm')}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {format(parseISO(flight.departureTime), 'EEE, dd MMM yyyy')}
                </p>
              </div>

              {/* Passengers */}
              <div className="border-b pb-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">Passengers</p>
                <p className="font-medium">{passengers.length} Passenger(s)</p>
                <p className="text-sm text-gray-500">{seatClass.replace('_', ' ')}</p>
              </div>

              {/* Selected Seats */}
              {selectedSeats.length > 0 && (
                <div className="border-b pb-4 mb-4">
                  <p className="text-sm text-gray-600 mb-2">Selected Seats</p>
                  <p className="font-medium">{selectedSeats.join(', ')}</p>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare ({passengers.length}x)</span>
                  <span>₹{(getPrice() * passengers.length).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span>₹{Math.round(totalPrice * 0.12).toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold text-sky-600">
                    ₹{Math.round(totalPrice * 1.12).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition flex items-center justify-center"
                  >
                    <HiArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </button>
                )}
                <button
                  onClick={handleContinue}
                  disabled={loading}
                  className="flex-1 bg-sky-600 text-white py-3 rounded-lg font-semibold hover:bg-sky-700 transition disabled:opacity-50 flex items-center justify-center"
                >
                  {currentStep === 2 ? 'Proceed to Payment' : 'Continue'}
                  <HiArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>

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

export default BookingPage;
