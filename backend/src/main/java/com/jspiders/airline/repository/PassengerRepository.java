package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PassengerRepository extends JpaRepository<Passenger, Long> {

    List<Passenger> findByBookingId(Long bookingId);

    Optional<Passenger> findByPassportNumber(String passportNumber);

    @Query("SELECT p FROM Passenger p WHERE p.booking.id = :bookingId AND p.checkedIn = false")
    List<Passenger> findNotCheckedInPassengers(Long bookingId);

    @Query("SELECT p FROM Passenger p WHERE p.booking.flight.id = :flightId AND p.checkedIn = true")
    List<Passenger> findCheckedInPassengersForFlight(Long flightId);

    @Query("SELECT p FROM Passenger p WHERE p.email = :email")
    List<Passenger> findByEmail(String email);

    @Query("SELECT p FROM Passenger p WHERE p.booking.pnr = :pnr")
    List<Passenger> findByPnr(String pnr);
}
