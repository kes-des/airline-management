import React from 'react';
import { format, parseISO, differenceInMinutes } from 'date-fns';
import { MdFlight, MdAirlineSeatReclineNormal } from 'react-icons/md';
import { HiClock } from 'react-icons/hi';

const FlightCard = ({ flight, onSelect, selected = false }) => {
  const departureTime = parseISO(flight.departureTime);
  const arrivalTime = parseISO(flight.arrivalTime);
  const durationMinutes = differenceInMinutes(arrivalTime, departureTime);
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;

  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden transition-all cursor-pointer hover:shadow-lg ${
        selected ? 'ring-2 ring-sky-500' : ''
      }`}
      onClick={() => onSelect?.(flight)}
    >
      <div className="p-6">
        {/* Airline Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
              <MdFlight className="w-6 h-6 text-sky-600 transform rotate-45" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{flight.airlineName || 'SkyWings'}</p>
              <p className="text-sm text-gray-500">{flight.flightNumber}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-sky-600">
              ₹{flight.economyPrice?.toLocaleString() || flight.basePrice?.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">per person</p>
          </div>
        </div>

        {/* Flight Route */}
        <div className="flex items-center justify-between">
          {/* Departure */}
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {format(departureTime, 'HH:mm')}
            </p>
            <p className="text-sm font-medium text-gray-700">{flight.departureAirportCode}</p>
            <p className="text-xs text-gray-500">{flight.departureCity}</p>
          </div>

          {/* Duration */}
          <div className="flex-1 px-4">
            <div className="flex items-center justify-center">
              <div className="flex-1 h-px bg-gray-300"></div>
              <div className="flex items-center space-x-1 px-2">
                <HiClock className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-500">
                  {hours}h {minutes}m
                </span>
              </div>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-1">
              {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}
            </p>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {format(arrivalTime, 'HH:mm')}
            </p>
            <p className="text-sm font-medium text-gray-700">{flight.arrivalAirportCode}</p>
            <p className="text-xs text-gray-500">{flight.arrivalCity}</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-gray-600">
              <MdAirlineSeatReclineNormal className="w-4 h-4" />
              <span>{flight.availableSeats || 'Available'} seats</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {flight.businessPrice && (
              <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs">
                Business: ₹{flight.businessPrice.toLocaleString()}
              </span>
            )}
            {flight.firstClassPrice && (
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                First: ₹{flight.firstClassPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <div className="bg-sky-50 px-6 py-3 text-center">
          <span className="text-sky-600 font-medium">✓ Selected</span>
        </div>
      )}
    </div>
  );
};

export default FlightCard;
