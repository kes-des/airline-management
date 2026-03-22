package com.jspiders.airline.service;

import com.jspiders.airline.dto.FlightDto;
import com.jspiders.airline.entity.Aircraft;
import com.jspiders.airline.entity.Flight;
import com.jspiders.airline.exception.BadRequestException;
import com.jspiders.airline.exception.ResourceNotFoundException;
import com.jspiders.airline.repository.AircraftRepository;
import com.jspiders.airline.repository.FlightRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class FlightService {

    private final FlightRepository flightRepository;
    private final AircraftRepository aircraftRepository;

    @Cacheable(value = "flightSearch", key = "#request.toString()")
    public FlightDto.SearchResult searchFlights(FlightDto.SearchRequest request) {
        log.info("Searching flights: {} -> {} on {}", request.getFrom(), request.getTo(), request.getDepartureDate());

        LocalDateTime startTime = request.getDepartureDate().atStartOfDay();
        LocalDateTime endTime = request.getDepartureDate().atTime(LocalTime.MAX);

        List<Flight> outboundFlights = flightRepository.searchFlights(
                request.getFrom().toUpperCase(),
                request.getTo().toUpperCase(),
                startTime,
                endTime,
                request.getPassengers()
        );

        List<FlightDto.FlightSummary> outboundSummaries = outboundFlights.stream()
                .map(this::mapToFlightSummary)
                .collect(Collectors.toList());

        List<FlightDto.FlightSummary> returnSummaries = null;
        if (request.getReturnDate() != null) {
            LocalDateTime returnStart = request.getReturnDate().atStartOfDay();
            LocalDateTime returnEnd = request.getReturnDate().atTime(LocalTime.MAX);

            List<Flight> returnFlights = flightRepository.searchFlights(
                    request.getTo().toUpperCase(),
                    request.getFrom().toUpperCase(),
                    returnStart,
                    returnEnd,
                    request.getPassengers()
            );

            returnSummaries = returnFlights.stream()
                    .map(this::mapToFlightSummary)
                    .collect(Collectors.toList());
        }

        return FlightDto.SearchResult.builder()
                .outboundFlights(outboundSummaries)
                .returnFlights(returnSummaries)
                .totalOutbound(outboundSummaries.size())
                .totalReturn(returnSummaries != null ? returnSummaries.size() : 0)
                .build();
    }

    public FlightDto.FlightResponse getFlightById(Long id) {
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight", "id", id));
        return mapToFlightResponse(flight);
    }

    public FlightDto.FlightResponse getFlightByNumber(String flightNumber) {
        Flight flight = flightRepository.findByFlightNumber(flightNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Flight", "flightNumber", flightNumber));
        return mapToFlightResponse(flight);
    }

    public Page<FlightDto.FlightSummary> getUpcomingFlights(Pageable pageable) {
        return flightRepository.findUpcomingFlights(LocalDateTime.now(), pageable)
                .map(this::mapToFlightSummary);
    }

    @Transactional
    @CacheEvict(value = "flightSearch", allEntries = true)
    public FlightDto.FlightResponse createFlight(FlightDto.CreateFlightRequest request) {
        log.info("Creating flight: {}", request.getFlightNumber());

        if (flightRepository.findByFlightNumber(request.getFlightNumber()).isPresent()) {
            throw new BadRequestException("Flight number already exists: " + request.getFlightNumber());
        }

        Aircraft aircraft = aircraftRepository.findById(request.getAircraftId())
                .orElseThrow(() -> new ResourceNotFoundException("Aircraft", "id", request.getAircraftId()));

        int duration = (int) Duration.between(request.getDepartureTime(), request.getArrivalTime()).toMinutes();

        Flight flight = Flight.builder()
                .flightNumber(request.getFlightNumber())
                .aircraft(aircraft)
                .departureCity(request.getDepartureCity())
                .departureAirport(request.getDepartureAirport())
                .departureAirportCode(request.getDepartureAirportCode().toUpperCase())
                .arrivalCity(request.getArrivalCity())
                .arrivalAirport(request.getArrivalAirport())
                .arrivalAirportCode(request.getArrivalAirportCode().toUpperCase())
                .departureTime(request.getDepartureTime())
                .arrivalTime(request.getArrivalTime())
                .durationMinutes(duration)
                .economyPrice(request.getEconomyPrice())
                .businessPrice(request.getBusinessPrice())
                .firstClassPrice(request.getFirstClassPrice())
                .totalSeats(aircraft.getTotalSeats())
                .availableSeats(aircraft.getTotalSeats())
                .economySeats(aircraft.getEconomySeats())
                .businessSeats(aircraft.getBusinessSeats())
                .firstClassSeats(aircraft.getFirstClassSeats())
                .status(Flight.FlightStatus.SCHEDULED)
                .gate(request.getGate())
                .terminal(request.getTerminal())
                .delayMinutes(0)
                .build();

        Flight savedFlight = flightRepository.save(flight);
        log.info("Flight created with ID: {}", savedFlight.getId());

        return mapToFlightResponse(savedFlight);
    }

    @Transactional
    @CacheEvict(value = "flightSearch", allEntries = true)
    public FlightDto.FlightResponse updateFlight(Long id, FlightDto.UpdateFlightRequest request) {
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight", "id", id));

        if (request.getDepartureTime() != null) flight.setDepartureTime(request.getDepartureTime());
        if (request.getArrivalTime() != null) flight.setArrivalTime(request.getArrivalTime());
        if (request.getEconomyPrice() != null) flight.setEconomyPrice(request.getEconomyPrice());
        if (request.getBusinessPrice() != null) flight.setBusinessPrice(request.getBusinessPrice());
        if (request.getFirstClassPrice() != null) flight.setFirstClassPrice(request.getFirstClassPrice());
        if (request.getStatus() != null) flight.setStatus(request.getStatus());
        if (request.getGate() != null) flight.setGate(request.getGate());
        if (request.getTerminal() != null) flight.setTerminal(request.getTerminal());
        if (request.getDelayMinutes() != null) flight.setDelayMinutes(request.getDelayMinutes());

        if (request.getDepartureTime() != null && request.getArrivalTime() != null) {
            int duration = (int) Duration.between(request.getDepartureTime(), request.getArrivalTime()).toMinutes();
            flight.setDurationMinutes(duration);
        }

        Flight updatedFlight = flightRepository.save(flight);
        return mapToFlightResponse(updatedFlight);
    }

    public List<String> getAllAirportCodes() {
        return flightRepository.findAllAirportCodes();
    }

    public List<String> getAllDepartureCities() {
        return flightRepository.findAllDepartureCities();
    }

    private FlightDto.FlightResponse mapToFlightResponse(Flight flight) {
        return FlightDto.FlightResponse.builder()
                .id(flight.getId())
                .flightNumber(flight.getFlightNumber())
                .departureCity(flight.getDepartureCity())
                .departureAirport(flight.getDepartureAirport())
                .departureAirportCode(flight.getDepartureAirportCode())
                .arrivalCity(flight.getArrivalCity())
                .arrivalAirport(flight.getArrivalAirport())
                .arrivalAirportCode(flight.getArrivalAirportCode())
                .departureTime(flight.getDepartureTime())
                .arrivalTime(flight.getArrivalTime())
                .durationMinutes(flight.getDurationMinutes())
                .duration(flight.getDuration())
                .aircraftModel(flight.getAircraft() != null ? flight.getAircraft().getModel() : null)
                .totalSeats(flight.getTotalSeats())
                .availableSeats(flight.getAvailableSeats())
                .economyPrice(flight.getEconomyPrice())
                .businessPrice(flight.getBusinessPrice())
                .firstClassPrice(flight.getFirstClassPrice())
                .status(flight.getStatus())
                .gate(flight.getGate())
                .terminal(flight.getTerminal())
                .delayMinutes(flight.getDelayMinutes())
                .build();
    }

    private FlightDto.FlightSummary mapToFlightSummary(Flight flight) {
        return FlightDto.FlightSummary.builder()
                .id(flight.getId())
                .flightNumber(flight.getFlightNumber())
                .route(flight.getRoute())
                .departureAirportCode(flight.getDepartureAirportCode())
                .arrivalAirportCode(flight.getArrivalAirportCode())
                .departureTime(flight.getDepartureTime())
                .arrivalTime(flight.getArrivalTime())
                .duration(flight.getDuration())
                .startingPrice(flight.getEconomyPrice())
                .availableSeats(flight.getAvailableSeats())
                .status(flight.getStatus())
                .build();
    }
}
