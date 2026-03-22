import React, { useState } from 'react';
import { MdEventSeat } from 'react-icons/md';

const SeatMap = ({ rows = [], onSeatSelect, selectedSeats = [] }) => {
  const [hoveredSeat, setHoveredSeat] = useState(null);

  const getSeatColor = (seat) => {
    if (!seat) return 'invisible';
    if (selectedSeats.includes(seat.seatNumber)) return 'bg-sky-600 text-white';
    if (seat.status === 'OCCUPIED') return 'bg-gray-400 cursor-not-allowed';
    if (seat.type === 'EMERGENCY_EXIT') return 'bg-green-200 hover:bg-green-300';
    if (seat.type === 'EXTRA_LEGROOM') return 'bg-amber-200 hover:bg-amber-300';
    return 'bg-gray-200 hover:bg-sky-200';
  };

  const handleSeatClick = (seat) => {
    if (seat && seat.status !== 'OCCUPIED') {
      onSeatSelect?.(seat);
    }
  };

  // Sample seat layout if no rows provided
  const sampleRows = rows.length > 0 ? rows : Array.from({ length: 20 }, (_, i) => ({
    rowNumber: i + 1,
    seats: [
      { seatNumber: `${i + 1}A`, column: 'A', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
      { seatNumber: `${i + 1}B`, column: 'B', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
      { seatNumber: `${i + 1}C`, column: 'C', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
      null, // Aisle
      { seatNumber: `${i + 1}D`, column: 'D', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
      { seatNumber: `${i + 1}E`, column: 'E', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
      { seatNumber: `${i + 1}F`, column: 'F', status: Math.random() > 0.7 ? 'OCCUPIED' : 'AVAILABLE' },
    ],
  }));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gray-200 rounded"></div>
          <span className="text-sm">Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-sky-600 rounded"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gray-400 rounded"></div>
          <span className="text-sm">Occupied</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-green-200 rounded"></div>
          <span className="text-sm">Emergency Exit</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-amber-200 rounded"></div>
          <span className="text-sm">Extra Legroom</span>
        </div>
      </div>

      {/* Airplane nose */}
      <div className="flex justify-center mb-4">
        <div className="w-32 h-16 bg-gray-300 rounded-t-full flex items-center justify-center">
          <span className="text-xs text-gray-600">FRONT</span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="flex justify-center gap-1 mb-2">
        <div className="w-6 text-center text-xs font-medium text-gray-500">A</div>
        <div className="w-6 text-center text-xs font-medium text-gray-500">B</div>
        <div className="w-6 text-center text-xs font-medium text-gray-500">C</div>
        <div className="w-4"></div>
        <div className="w-6 text-center text-xs font-medium text-gray-500">D</div>
        <div className="w-6 text-center text-xs font-medium text-gray-500">E</div>
        <div className="w-6 text-center text-xs font-medium text-gray-500">F</div>
      </div>

      {/* Seat Rows */}
      <div className="space-y-1 max-h-96 overflow-y-auto">
        {sampleRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-center gap-1">
            <span className="w-6 text-xs text-gray-500 text-right pr-2">
              {row.rowNumber}
            </span>
            {row.seats.map((seat, seatIndex) => (
              seat === null ? (
                <div key={seatIndex} className="w-4"></div>
              ) : (
                <button
                  key={seat.seatNumber}
                  className={`w-6 h-6 rounded text-xs font-medium transition-colors ${getSeatColor(seat)}`}
                  onClick={() => handleSeatClick(seat)}
                  onMouseEnter={() => setHoveredSeat(seat)}
                  onMouseLeave={() => setHoveredSeat(null)}
                  disabled={seat.status === 'OCCUPIED'}
                  title={seat.seatNumber}
                >
                  <MdEventSeat className="w-4 h-4 mx-auto" />
                </button>
              )
            ))}
          </div>
        ))}
      </div>

      {/* Tooltip */}
      {hoveredSeat && hoveredSeat.status !== 'OCCUPIED' && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-center">
          <p className="font-medium">Seat {hoveredSeat.seatNumber}</p>
          {hoveredSeat.price && (
            <p className="text-sm text-gray-600">+₹{hoveredSeat.price}</p>
          )}
        </div>
      )}

      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <div className="mt-4 p-4 bg-sky-50 rounded-lg">
          <p className="font-medium text-sky-900">Selected Seats:</p>
          <p className="text-sky-700">{selectedSeats.join(', ')}</p>
        </div>
      )}
    </div>
  );
};

export default SeatMap;
