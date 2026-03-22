package com.jspiders.airline.service;

import com.jspiders.airline.dto.BookingDto;
import com.jspiders.airline.dto.FlightDto;
import com.jspiders.airline.dto.PassengerDto;
import com.jspiders.airline.entity.*;
import com.jspiders.airline.exception.BadRequestException;
import com.jspiders.airline.exception.BookingException;
import com.jspiders.airline.exception.ResourceNotFoundException;
import com.jspiders.airline.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;
    private final PassengerRepository passengerRepository;
    private final SeatRepository seatRepository;

    @Value("${app.booking.hold-time-minutes:30}")
    private Integer holdTimeMinutes;

    @Value("${app.payment.tax-percentage:18.0}")
    private Double taxPercentage;

    @Transactional
    public BookingDto.BookingResponse createBooking(String userEmail, BookingDto.CreateBookingRequest request) {
        log.info("Creating booking for user: {}", userEmail);

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        Flight flight = flightRepository.findById(request.getFlightId())
                .orElseThrow(() -> new ResourceNotFoundException("Flight", "id", request.getFlightId()));

        // Validate flight is available
        if (flight.getStatus() == Flight.FlightStatus.CANCELLED) {
            throw new BookingException("Flight is cancelled");
        }
        if (flight.getDepartureTime().isBefore(LocalDateTime.now())) {
            throw new BookingException("Cannot book past flights");
        }
        if (flight.getAvailableSeats() < request.getPassengers().size()) {
            throw new BookingException("Not enough seats available");
        }

        // Calculate pricing
        BigDecimal basePrice = calculateBasePrice(flight, request.getSeatClass(), request.getPassengers().size());
        BigDecimal taxAmount = basePrice.multiply(BigDecimal.valueOf(taxPercentage / 100)).setScale(2, RoundingMode.HALF_UP);
        BigDecimal totalAmount = basePrice.add(taxAmount);

        // Create booking
        Booking booking = Booking.builder()
                .user(user)
                .flight(flight)
                .bookingType(request.getBookingType())
                .seatClass(request.getSeatClass())
                .passengerCount(request.getPassengers().size())
                .basePrice(basePrice)
                .taxAmount(taxAmount)
                .totalAmount(totalAmount)
                .contactEmail(request.getContactEmail())
                .contactPhone(request.getContactPhone())
                .promoCode(request.getPromoCode())
                .status(Booking.BookingStatus.PENDING)
                .bookingExpiryTime(LocalDateTime.now().plusMinutes(holdTimeMinutes))
                .build();

        Booking savedBooking = bookingRepository.save(booking);

        // Create passengers
        List<Passenger> passengers = request.getPassengers().stream()
                .map(p -> createPassenger(p, savedBooking))
                .collect(Collectors.toList());
        passengerRepository.saveAll(passengers);
        savedBooking.setPassengers(passengers);

        // Update flight availability
        flight.setAvailableSeats(flight.getAvailableSeats() - request.getPassengers().size());
        flightRepository.save(flight);

        log.info("Booking created: {} with PNR: {}", savedBooking.getBookingReference(), savedBooking.getPnr());

        return mapToBookingResponse(savedBooking);
    }

    public BookingDto.BookingResponse getBookingById(Long id, String userEmail) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", id));

        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new BadRequestException("Unauthorized access to booking");
        }

        return mapToBookingResponse(booking);
    }

    public BookingDto.BookingResponse getBookingByReference(String reference) {
        Booking booking = bookingRepository.findByBookingReference(reference)
                .orElseGet(() -> bookingRepository.findByPnr(reference)
                        .orElseThrow(() -> new ResourceNotFoundException("Booking", "reference", reference)));

        return mapToBookingResponse(booking);
    }

    public List<BookingDto.BookingSummary> getUserBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        return bookingRepository.findByUserId(user.getId()).stream()
                .map(this::mapToBookingSummary)
                .collect(Collectors.toList());
    }

    public List<BookingDto.BookingSummary> getUpcomingBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        return bookingRepository.findUpcomingBookings(user.getId(), LocalDateTime.now()).stream()
                .map(this::mapToBookingSummary)
                .collect(Collectors.toList());
    }

    @Transactional
    public BookingDto.BookingResponse confirmBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (booking.getStatus() != Booking.BookingStatus.PENDING) {
            throw new BookingException("Booking is not in pending status");
        }

        if (booking.getBookingExpiryTime().isBefore(LocalDateTime.now())) {
            throw new BookingException("Booking has expired");
        }

        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        Booking savedBooking = bookingRepository.save(booking);

        log.info("Booking confirmed: {}", savedBooking.getBookingReference());
        return mapToBookingResponse(savedBooking);
    }

    @Transactional
    public BookingDto.BookingResponse cancelBooking(Long bookingId, String userEmail, BookingDto.CancelBookingRequest request) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new BadRequestException("Unauthorized access to booking");
        }

        if (booking.getStatus() == Booking.BookingStatus.CANCELLED) {
            throw new BookingException("Booking is already cancelled");
        }

        if (booking.getStatus() == Booking.BookingStatus.COMPLETED) {
            throw new BookingException("Cannot cancel completed booking");
        }

        // Restore flight availability
        Flight flight = booking.getFlight();
        flight.setAvailableSeats(flight.getAvailableSeats() + booking.getPassengerCount());
        flightRepository.save(flight);

        booking.setStatus(Booking.BookingStatus.CANCELLED);
        booking.setCancellationTime(LocalDateTime.now());
        booking.setCancellationReason(request.getReason());

        // Calculate refund (simplified - could have complex rules)
        BigDecimal refundAmount = calculateRefundAmount(booking);
        booking.setRefundAmount(refundAmount);

        Booking savedBooking = bookingRepository.save(booking);
        log.info("Booking cancelled: {} with refund: {}", savedBooking.getBookingReference(), refundAmount);

        return mapToBookingResponse(savedBooking);
    }

    private BigDecimal calculateBasePrice(Flight flight, Booking.SeatClass seatClass, int passengerCount) {
        BigDecimal pricePerSeat;
        switch (seatClass) {
            case BUSINESS:
                pricePerSeat = flight.getBusinessPrice() != null ? flight.getBusinessPrice() : flight.getEconomyPrice().multiply(BigDecimal.valueOf(2));
                break;
            case FIRST_CLASS:
                pricePerSeat = flight.getFirstClassPrice() != null ? flight.getFirstClassPrice() : flight.getEconomyPrice().multiply(BigDecimal.valueOf(3));
                break;
            default:
                pricePerSeat = flight.getEconomyPrice();
        }
        return pricePerSeat.multiply(BigDecimal.valueOf(passengerCount));
    }

    private BigDecimal calculateRefundAmount(Booking booking) {
        LocalDateTime departureTime = booking.getFlight().getDepartureTime();
        LocalDateTime now = LocalDateTime.now();
        long hoursUntilDeparture = java.time.Duration.between(now, departureTime).toHours();

        if (hoursUntilDeparture > 72) {
            return booking.getTotalAmount().multiply(BigDecimal.valueOf(0.90)); // 90% refund
        } else if (hoursUntilDeparture > 24) {
            return booking.getTotalAmount().multiply(BigDecimal.valueOf(0.75)); // 75% refund
        } else if (hoursUntilDeparture > 4) {
            return booking.getTotalAmount().multiply(BigDecimal.valueOf(0.50)); // 50% refund
        }
        return BigDecimal.ZERO; // No refund within 4 hours
    }

    private Passenger createPassenger(PassengerDto.CreatePassengerRequest request, Booking booking) {
        return Passenger.builder()
                .booking(booking)
                .title(request.getTitle())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .passengerType(request.getPassengerType())
                .dateOfBirth(request.getDateOfBirth())
                .gender(request.getGender())
                .nationality(request.getNationality())
                .passportNumber(request.getPassportNumber())
                .passportExpiry(request.getPassportExpiry())
                .passportIssuingCountry(request.getPassportIssuingCountry())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .mealPreference(request.getMealPreference())
                .specialAssistance(request.getSpecialAssistance())
                .checkedIn(false)
                .build();
    }

    private BookingDto.BookingResponse mapToBookingResponse(Booking booking) {
        return BookingDto.BookingResponse.builder()
                .id(booking.getId())
                .bookingReference(booking.getBookingReference())
                .pnr(booking.getPnr())
                .bookingType(booking.getBookingType())
                .seatClass(booking.getSeatClass())
                .flight(mapToFlightSummary(booking.getFlight()))
                .passengers(booking.getPassengers().stream()
                        .map(this::mapToPassengerResponse)
                        .collect(Collectors.toList()))
                .passengerCount(booking.getPassengerCount())
                .basePrice(booking.getBasePrice())
                .taxAmount(booking.getTaxAmount())
                .discountAmount(booking.getDiscountAmount())
                .totalAmount(booking.getTotalAmount())
                .promoCode(booking.getPromoCode())
                .status(booking.getStatus())
                .contactEmail(booking.getContactEmail())
                .contactPhone(booking.getContactPhone())
                .checkedIn(booking.getCheckedIn())
                .checkInTime(booking.getCheckInTime())
                .bookingExpiryTime(booking.getBookingExpiryTime())
                .createdAt(booking.getCreatedAt())
                .build();
    }

    private BookingDto.BookingSummary mapToBookingSummary(Booking booking) {
        return BookingDto.BookingSummary.builder()
                .id(booking.getId())
                .bookingReference(booking.getBookingReference())
                .pnr(booking.getPnr())
                .route(booking.getFlight().getRoute())
                .departureTime(booking.getFlight().getDepartureTime())
                .seatClass(booking.getSeatClass().name())
                .passengerCount(booking.getPassengerCount())
                .totalAmount(booking.getTotalAmount())
                .status(booking.getStatus())
                .checkedIn(booking.getCheckedIn())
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
                .status(flight.getStatus())
                .build();
    }

    private PassengerDto.PassengerResponse mapToPassengerResponse(Passenger passenger) {
        return PassengerDto.PassengerResponse.builder()
                .id(passenger.getId())
                .title(passenger.getTitle())
                .firstName(passenger.getFirstName())
                .lastName(passenger.getLastName())
                .fullName(passenger.getFullName())
                .passengerType(passenger.getPassengerType())
                .dateOfBirth(passenger.getDateOfBirth())
                .age(passenger.getAge())
                .gender(passenger.getGender())
                .nationality(passenger.getNationality())
                .passportNumber(passenger.getPassportNumber())
                .passportExpiry(passenger.getPassportExpiry())
                .email(passenger.getEmail())
                .phoneNumber(passenger.getPhoneNumber())
                .seatNumber(passenger.getSeatNumber())
                .mealPreference(passenger.getMealPreference())
                .specialAssistance(passenger.getSpecialAssistance())
                .checkedIn(passenger.getCheckedIn())
                .boardingPass(passenger.getBoardingPass())
                .build();
    }
}
