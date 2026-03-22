package com.jspiders.airline.controller;

import com.jspiders.airline.dto.FlightDto;
import com.jspiders.airline.service.FlightService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
@Tag(name = "Flights", description = "Flight search and management APIs")
public class FlightController {

    private final FlightService flightService;

    @PostMapping("/search")
    @Operation(summary = "Search for available flights")
    public ResponseEntity<FlightDto.SearchResult> searchFlights(
            @Valid @RequestBody FlightDto.SearchRequest request) {
        FlightDto.SearchResult result = flightService.searchFlights(request);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get flight details by ID")
    public ResponseEntity<FlightDto.FlightResponse> getFlightById(@PathVariable Long id) {
        FlightDto.FlightResponse response = flightService.getFlightById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/number/{flightNumber}")
    @Operation(summary = "Get flight details by flight number")
    public ResponseEntity<FlightDto.FlightResponse> getFlightByNumber(@PathVariable String flightNumber) {
        FlightDto.FlightResponse response = flightService.getFlightByNumber(flightNumber);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/upcoming")
    @Operation(summary = "Get upcoming flights")
    public ResponseEntity<Page<FlightDto.FlightSummary>> getUpcomingFlights(Pageable pageable) {
        Page<FlightDto.FlightSummary> flights = flightService.getUpcomingFlights(pageable);
        return ResponseEntity.ok(flights);
    }

    @GetMapping("/airports")
    @Operation(summary = "Get all airport codes")
    public ResponseEntity<List<String>> getAirportCodes() {
        List<String> codes = flightService.getAllAirportCodes();
        return ResponseEntity.ok(codes);
    }

    @GetMapping("/cities")
    @Operation(summary = "Get all departure cities")
    public ResponseEntity<List<String>> getCities() {
        List<String> cities = flightService.getAllDepartureCities();
        return ResponseEntity.ok(cities);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create a new flight (Admin only)")
    public ResponseEntity<FlightDto.FlightResponse> createFlight(
            @Valid @RequestBody FlightDto.CreateFlightRequest request) {
        FlightDto.FlightResponse response = flightService.createFlight(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update flight details (Admin only)")
    public ResponseEntity<FlightDto.FlightResponse> updateFlight(
            @PathVariable Long id,
            @Valid @RequestBody FlightDto.UpdateFlightRequest request) {
        FlightDto.FlightResponse response = flightService.updateFlight(id, request);
        return ResponseEntity.ok(response);
    }
}
