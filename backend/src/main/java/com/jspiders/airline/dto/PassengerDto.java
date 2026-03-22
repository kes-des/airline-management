package com.jspiders.airline.dto;

import com.jspiders.airline.entity.Passenger;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

public class PassengerDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreatePassengerRequest {
        @NotNull(message = "Title is required")
        private Passenger.Title title;

        @NotBlank(message = "First name is required")
        @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
        private String firstName;

        @NotBlank(message = "Last name is required")
        @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
        private String lastName;

        @NotNull(message = "Passenger type is required")
        private Passenger.PassengerType passengerType;

        @NotNull(message = "Date of birth is required")
        @Past(message = "Date of birth must be in the past")
        private LocalDate dateOfBirth;

        @NotNull(message = "Gender is required")
        private Passenger.Gender gender;

        private String nationality;
        private String passportNumber;
        private LocalDate passportExpiry;
        private String passportIssuingCountry;

        @Email(message = "Invalid email format")
        private String email;

        private String phoneNumber;
        private String mealPreference;
        private String specialAssistance;
        private String preferredSeat;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PassengerResponse {
        private Long id;
        private Passenger.Title title;
        private String firstName;
        private String lastName;
        private String fullName;
        private Passenger.PassengerType passengerType;
        private LocalDate dateOfBirth;
        private Integer age;
        private Passenger.Gender gender;
        private String nationality;
        private String passportNumber;
        private LocalDate passportExpiry;
        private String email;
        private String phoneNumber;
        private String seatNumber;
        private String mealPreference;
        private String specialAssistance;
        private Boolean checkedIn;
        private String boardingPass;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UpdatePassengerRequest {
        private String firstName;
        private String lastName;
        private String passportNumber;
        private LocalDate passportExpiry;
        private String passportIssuingCountry;
        private String email;
        private String phoneNumber;
        private String mealPreference;
        private String specialAssistance;
    }
}
