package com.jspiders.airline.dto;

import com.jspiders.airline.entity.Booking;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class BookingDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateBookingRequest {
        @NotNull(message = "Flight ID is required")
        private Long flightId;

        private Long returnFlightId;

        @NotNull(message = "Booking type is required")
        private Booking.BookingType bookingType;

        @NotNull(message = "Seat class is required")
        private Booking.SeatClass seatClass;

        @NotEmpty(message = "At least one passenger is required")
        @Valid
        private List<PassengerDto.CreatePassengerRequest> passengers;

        @NotBlank(message = "Contact email is required")
        @Email(message = "Invalid email format")
        private String contactEmail;

        @NotBlank(message = "Contact phone is required")
        private String contactPhone;

        private String promoCode;
        private List<String> selectedSeats;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BookingResponse {
        private Long id;
        private String bookingReference;
        private String pnr;
        private Booking.BookingType bookingType;
        private Booking.SeatClass seatClass;
        private FlightDto.FlightSummary flight;
        private FlightDto.FlightSummary returnFlight;
        private List<PassengerDto.PassengerResponse> passengers;
        private Integer passengerCount;
        private BigDecimal basePrice;
        private BigDecimal taxAmount;
        private BigDecimal discountAmount;
        private BigDecimal totalAmount;
        private String promoCode;
        private Booking.BookingStatus status;
        private String contactEmail;
        private String contactPhone;
        private PaymentDto.PaymentResponse payment;
        private Boolean checkedIn;
        private LocalDateTime checkInTime;
        private LocalDateTime bookingExpiryTime;
        private LocalDateTime createdAt;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BookingSummary {
        private Long id;
        private String bookingReference;
        private String pnr;
        private String route;
        private LocalDateTime departureTime;
        private String seatClass;
        private Integer passengerCount;
        private BigDecimal totalAmount;
        private Booking.BookingStatus status;
        private Boolean checkedIn;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PriceBreakdown {
        private BigDecimal basePrice;
        private BigDecimal taxes;
        private BigDecimal fees;
        private BigDecimal seatCharges;
        private BigDecimal baggageCharges;
        private BigDecimal mealCharges;
        private BigDecimal discount;
        private BigDecimal totalAmount;
        private String currency;
        private Integer passengerCount;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CancelBookingRequest {
        @NotBlank(message = "Cancellation reason is required")
        private String reason;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CheckInRequest {
        @NotNull(message = "Booking ID is required")
        private Long bookingId;

        private List<Long> passengerIds;
        private List<String> seatPreferences;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CheckInResponse {
        private String bookingReference;
        private String pnr;
        private List<BoardingPass> boardingPasses;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BoardingPass {
        private String passengerName;
        private String flightNumber;
        private String route;
        private String seatNumber;
        private String gate;
        private String terminal;
        private LocalDateTime boardingTime;
        private LocalDateTime departureTime;
        private String qrCode;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RetrieveBookingRequest {
        @NotBlank(message = "PNR or booking reference is required")
        private String reference;

        @NotBlank(message = "Last name is required")
        private String lastName;
    }
}
