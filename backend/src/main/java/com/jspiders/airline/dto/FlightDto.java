package com.jspiders.airline.dto;

import com.jspiders.airline.entity.Flight;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class FlightDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SearchRequest {
        @NotBlank(message = "Departure airport code is required")
        @Size(min = 3, max = 3, message = "Airport code must be 3 characters")
        private String from;

        @NotBlank(message = "Arrival airport code is required")
        @Size(min = 3, max = 3, message = "Airport code must be 3 characters")
        private String to;

        @NotNull(message = "Departure date is required")
        @Future(message = "Departure date must be in the future")
        private LocalDate departureDate;

        private LocalDate returnDate;

        @Min(value = 1, message = "At least 1 passenger required")
        @Max(value = 9, message = "Maximum 9 passengers allowed")
        private Integer passengers = 1;

        private String seatClass = "ECONOMY";
        private Boolean directOnly = false;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class FlightResponse {
        private Long id;
        private String flightNumber;
        private String departureCity;
        private String departureAirport;
        private String departureAirportCode;
        private String arrivalCity;
        private String arrivalAirport;
        private String arrivalAirportCode;
        private LocalDateTime departureTime;
        private LocalDateTime arrivalTime;
        private Integer durationMinutes;
        private String duration;
        private String aircraftModel;
        private Integer totalSeats;
        private Integer availableSeats;
        private BigDecimal economyPrice;
        private BigDecimal businessPrice;
        private BigDecimal firstClassPrice;
        private Flight.FlightStatus status;
        private String gate;
        private String terminal;
        private Integer delayMinutes;
        private List<SeatDto.SeatResponse> seats;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class FlightSummary {
        private Long id;
        private String flightNumber;
        private String route;
        private String departureAirportCode;
        private String arrivalAirportCode;
        private LocalDateTime departureTime;
        private LocalDateTime arrivalTime;
        private String duration;
        private BigDecimal startingPrice;
        private Integer availableSeats;
        private Flight.FlightStatus status;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateFlightRequest {
        @NotBlank(message = "Flight number is required")
        private String flightNumber;

        @NotNull(message = "Aircraft ID is required")
        private Long aircraftId;

        @NotBlank(message = "Departure city is required")
        private String departureCity;

        @NotBlank(message = "Departure airport is required")
        private String departureAirport;

        @NotBlank(message = "Departure airport code is required")
        @Size(min = 3, max = 3)
        private String departureAirportCode;

        @NotBlank(message = "Arrival city is required")
        private String arrivalCity;

        @NotBlank(message = "Arrival airport is required")
        private String arrivalAirport;

        @NotBlank(message = "Arrival airport code is required")
        @Size(min = 3, max = 3)
        private String arrivalAirportCode;

        @NotNull(message = "Departure time is required")
        private LocalDateTime departureTime;

        @NotNull(message = "Arrival time is required")
        private LocalDateTime arrivalTime;

        @NotNull(message = "Economy price is required")
        @Positive(message = "Price must be positive")
        private BigDecimal economyPrice;

        @Positive(message = "Price must be positive")
        private BigDecimal businessPrice;

        @Positive(message = "Price must be positive")
        private BigDecimal firstClassPrice;

        private String gate;
        private String terminal;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UpdateFlightRequest {
        private LocalDateTime departureTime;
        private LocalDateTime arrivalTime;
        private BigDecimal economyPrice;
        private BigDecimal businessPrice;
        private BigDecimal firstClassPrice;
        private Flight.FlightStatus status;
        private String gate;
        private String terminal;
        private Integer delayMinutes;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SearchResult {
        private List<FlightSummary> outboundFlights;
        private List<FlightSummary> returnFlights;
        private Integer totalOutbound;
        private Integer totalReturn;
    }
}
