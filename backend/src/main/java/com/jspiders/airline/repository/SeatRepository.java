package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Booking;
import com.jspiders.airline.entity.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {

    List<Seat> findByFlightId(Long flightId);

    Optional<Seat> findByFlightIdAndSeatNumber(Long flightId, String seatNumber);

    @Query("SELECT s FROM Seat s WHERE s.flight.id = :flightId AND s.status = 'AVAILABLE'")
    List<Seat> findAvailableSeats(Long flightId);

    @Query("SELECT s FROM Seat s WHERE s.flight.id = :flightId AND s.seatClass = :seatClass AND s.status = 'AVAILABLE'")
    List<Seat> findAvailableSeatsByClass(Long flightId, Booking.SeatClass seatClass);

    @Query("SELECT s FROM Seat s WHERE s.flight.id = :flightId AND s.status = 'AVAILABLE' AND s.seatType = :type")
    List<Seat> findAvailableSeatsByType(Long flightId, Seat.SeatType type);

    @Query("SELECT s FROM Seat s WHERE s.flight.id = :flightId AND s.hasExtraLegroom = true AND s.status = 'AVAILABLE'")
    List<Seat> findAvailableExtraLegroomSeats(Long flightId);

    @Query("SELECT COUNT(s) FROM Seat s WHERE s.flight.id = :flightId AND s.status = 'AVAILABLE'")
    Long countAvailableSeats(Long flightId);

    @Query("SELECT COUNT(s) FROM Seat s WHERE s.flight.id = :flightId AND s.seatClass = :seatClass AND s.status = 'AVAILABLE'")
    Long countAvailableSeatsByClass(Long flightId, Booking.SeatClass seatClass);
}
