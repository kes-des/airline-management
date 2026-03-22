package com.jspiders.airline.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "passengers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Passenger {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Title title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PassengerType passengerType = PassengerType.ADULT;

    @Column(nullable = false)
    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;

    private String nationality;
    private String passportNumber;
    private LocalDate passportExpiry;
    private String passportIssuingCountry;

    private String email;
    private String phoneNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "seat_id")
    private Seat assignedSeat;

    private String seatNumber;
    private String mealPreference;
    private String specialAssistance;
    
    private Boolean checkedIn = false;
    private String boardingPass;
    private Integer baggageAllowance;
    private Integer extraBaggageCount = 0;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public enum Title {
        MR, MRS, MS, MISS, DR, MASTER
    }

    public enum PassengerType {
        ADULT, CHILD, INFANT
    }

    public enum Gender {
        MALE, FEMALE, OTHER
    }

    public String getFullName() {
        return title + " " + firstName + " " + lastName;
    }

    public int getAge() {
        return LocalDate.now().getYear() - dateOfBirth.getYear();
    }
}
