package com.jspiders.airline.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "seats", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"flight_id", "seat_number"})
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flight_id", nullable = false)
    private Flight flight;

    @Column(nullable = false)
    private String seatNumber; // e.g., "1A", "12F"

    @Column(nullable = false)
    private Integer rowNumber;

    @Column(nullable = false, length = 1)
    private String seatLetter; // A, B, C, D, E, F

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Booking.SeatClass seatClass;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SeatType seatType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SeatStatus status = SeatStatus.AVAILABLE;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "passenger_id")
    private Passenger passenger;

    private Boolean hasExtraLegroom = false;
    private Boolean isEmergencyExit = false;
    private Boolean isNearWindow = false;
    private Boolean isNearAisle = false;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public enum SeatType {
        WINDOW, MIDDLE, AISLE
    }

    public enum SeatStatus {
        AVAILABLE, BOOKED, BLOCKED, OCCUPIED
    }

    @PrePersist
    public void determineSeatType() {
        if (seatLetter != null) {
            char letter = seatLetter.charAt(0);
            if (letter == 'A' || letter == 'F') {
                seatType = SeatType.WINDOW;
                isNearWindow = true;
            } else if (letter == 'C' || letter == 'D') {
                seatType = SeatType.AISLE;
                isNearAisle = true;
            } else {
                seatType = SeatType.MIDDLE;
            }
        }
    }
}
