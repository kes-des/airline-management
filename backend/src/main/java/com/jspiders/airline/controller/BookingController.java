package com.jspiders.airline.controller;

import com.jspiders.airline.dto.BookingDto;
import com.jspiders.airline.service.BookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@Tag(name = "Bookings", description = "Flight booking management APIs")
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    @Operation(summary = "Create a new booking")
    public ResponseEntity<BookingDto.BookingResponse> createBooking(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody BookingDto.CreateBookingRequest request) {
        BookingDto.BookingResponse response = bookingService.createBooking(
                userDetails.getUsername(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get booking by ID")
    public ResponseEntity<BookingDto.BookingResponse> getBookingById(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        BookingDto.BookingResponse response = bookingService.getBookingById(id, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/reference/{reference}")
    @Operation(summary = "Get booking by reference or PNR")
    public ResponseEntity<BookingDto.BookingResponse> getBookingByReference(
            @PathVariable String reference) {
        BookingDto.BookingResponse response = bookingService.getBookingByReference(reference);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/retrieve")
    @Operation(summary = "Retrieve booking by PNR and last name")
    public ResponseEntity<BookingDto.BookingResponse> retrieveBooking(
            @Valid @RequestBody BookingDto.RetrieveBookingRequest request) {
        // In real implementation, validate last name
        BookingDto.BookingResponse response = bookingService.getBookingByReference(request.getReference());
        return ResponseEntity.ok(response);
    }

    @GetMapping
    @Operation(summary = "Get all bookings for current user")
    public ResponseEntity<List<BookingDto.BookingSummary>> getUserBookings(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<BookingDto.BookingSummary> bookings = bookingService.getUserBookings(userDetails.getUsername());
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/upcoming")
    @Operation(summary = "Get upcoming bookings for current user")
    public ResponseEntity<List<BookingDto.BookingSummary>> getUpcomingBookings(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<BookingDto.BookingSummary> bookings = bookingService.getUpcomingBookings(userDetails.getUsername());
        return ResponseEntity.ok(bookings);
    }

    @PostMapping("/{id}/confirm")
    @Operation(summary = "Confirm a pending booking")
    public ResponseEntity<BookingDto.BookingResponse> confirmBooking(@PathVariable Long id) {
        BookingDto.BookingResponse response = bookingService.confirmBooking(id);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/cancel")
    @Operation(summary = "Cancel a booking")
    public ResponseEntity<BookingDto.BookingResponse> cancelBooking(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody BookingDto.CancelBookingRequest request) {
        BookingDto.BookingResponse response = bookingService.cancelBooking(
                id, userDetails.getUsername(), request);
        return ResponseEntity.ok(response);
    }
}
