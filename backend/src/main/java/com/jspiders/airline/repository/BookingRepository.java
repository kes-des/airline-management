package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Booking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByBookingReference(String bookingReference);

    Optional<Booking> findByPnr(String pnr);

    List<Booking> findByUserId(Long userId);

    Page<Booking> findByUserId(Long userId, Pageable pageable);

    List<Booking> findByUserIdAndStatus(Long userId, Booking.BookingStatus status);

    List<Booking> findByFlightId(Long flightId);

    List<Booking> findByStatus(Booking.BookingStatus status);

    @Query("SELECT b FROM Booking b WHERE b.status = 'PENDING' AND b.bookingExpiryTime < :now")
    List<Booking> findExpiredPendingBookings(LocalDateTime now);

    @Query("SELECT b FROM Booking b WHERE b.user.id = :userId " +
           "AND b.flight.departureTime > :now " +
           "AND b.status IN ('CONFIRMED', 'PENDING') " +
           "ORDER BY b.flight.departureTime")
    List<Booking> findUpcomingBookings(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Query("SELECT b FROM Booking b WHERE b.user.id = :userId " +
           "AND b.flight.arrivalTime < :now " +
           "ORDER BY b.flight.arrivalTime DESC")
    List<Booking> findPastBookings(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.flight.id = :flightId AND b.status = 'CONFIRMED'")
    Long countConfirmedBookingsForFlight(Long flightId);

    @Query("SELECT b FROM Booking b WHERE b.flight.id = :flightId AND b.checkedIn = false " +
           "AND b.status = 'CONFIRMED' ORDER BY b.createdAt")
    List<Booking> findNotCheckedInBookings(Long flightId);

    @Query("SELECT b FROM Booking b WHERE b.contactEmail = :email OR b.user.email = :email")
    List<Booking> findBookingsByEmail(String email);

    Boolean existsByPnr(String pnr);

    Boolean existsByBookingReference(String bookingReference);
}
