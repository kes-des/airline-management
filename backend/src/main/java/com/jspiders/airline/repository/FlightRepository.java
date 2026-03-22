package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Flight;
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
public interface FlightRepository extends JpaRepository<Flight, Long> {

    Optional<Flight> findByFlightNumber(String flightNumber);

    @Query("SELECT f FROM Flight f WHERE " +
           "f.departureAirportCode = :from AND " +
           "f.arrivalAirportCode = :to AND " +
           "f.departureTime >= :startTime AND " +
           "f.departureTime < :endTime AND " +
           "f.status NOT IN ('CANCELLED') AND " +
           "f.availableSeats >= :passengers " +
           "ORDER BY f.departureTime")
    List<Flight> searchFlights(
            @Param("from") String from,
            @Param("to") String to,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime,
            @Param("passengers") Integer passengers
    );

    @Query("SELECT f FROM Flight f WHERE f.departureTime BETWEEN :start AND :end ORDER BY f.departureTime")
    List<Flight> findFlightsBetweenDates(LocalDateTime start, LocalDateTime end);

    List<Flight> findByDepartureCityAndArrivalCity(String departureCity, String arrivalCity);

    List<Flight> findByStatus(Flight.FlightStatus status);

    @Query("SELECT f FROM Flight f WHERE f.departureTime > :now AND f.status = 'SCHEDULED' ORDER BY f.departureTime")
    Page<Flight> findUpcomingFlights(LocalDateTime now, Pageable pageable);

    @Query("SELECT DISTINCT f.departureCity FROM Flight f ORDER BY f.departureCity")
    List<String> findAllDepartureCities();

    @Query("SELECT DISTINCT f.arrivalCity FROM Flight f ORDER BY f.arrivalCity")
    List<String> findAllArrivalCities();

    @Query("SELECT DISTINCT f.departureAirportCode FROM Flight f ORDER BY f.departureAirportCode")
    List<String> findAllAirportCodes();

    @Query("SELECT f FROM Flight f WHERE f.departureAirportCode = :code OR f.arrivalAirportCode = :code")
    List<Flight> findFlightsByAirportCode(String code);
}
