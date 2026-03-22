package com.jspiders.airline.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "flights")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String flightNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "aircraft_id", nullable = false)
    private Aircraft aircraft;

    @Column(nullable = false)
    private String departureCity;

    @Column(nullable = false)
    private String departureAirport;

    @Column(nullable = false, length = 3)
    private String departureAirportCode;

    @Column(nullable = false)
    private String arrivalCity;

    @Column(nullable = false)
    private String arrivalAirport;

    @Column(nullable = false, length = 3)
    private String arrivalAirportCode;

    @Column(nullable = false)
    private LocalDateTime departureTime;

    @Column(nullable = false)
    private LocalDateTime arrivalTime;

    @Column(nullable = false)
    private Integer durationMinutes;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal economyPrice;

    @Column(precision = 10, scale = 2)
    private BigDecimal businessPrice;

    @Column(precision = 10, scale = 2)
    private BigDecimal firstClassPrice;

    @Column(nullable = false)
    private Integer totalSeats;

    @Column(nullable = false)
    private Integer availableSeats;

    private Integer economySeats;
    private Integer businessSeats;
    private Integer firstClassSeats;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FlightStatus status = FlightStatus.SCHEDULED;

    private String gate;
    private String terminal;
    private Integer delayMinutes = 0;

    @OneToMany(mappedBy = "flight", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Seat> seats = new ArrayList<>();

    @OneToMany(mappedBy = "flight", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Booking> bookings = new ArrayList<>();

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public enum FlightStatus {
        SCHEDULED, BOARDING, DEPARTED, IN_FLIGHT, LANDED, ARRIVED, CANCELLED, DELAYED
    }

    public String getRoute() {
        return departureAirportCode + " → " + arrivalAirportCode;
    }

    public String getDuration() {
        int hours = durationMinutes / 60;
        int mins = durationMinutes % 60;
        return hours + "h " + mins + "m";
    }
}
