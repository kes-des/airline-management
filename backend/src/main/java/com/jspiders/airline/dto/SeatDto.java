package com.jspiders.airline.dto;

import com.jspiders.airline.entity.Booking;
import com.jspiders.airline.entity.Seat;
import lombok.*;

public class SeatDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SeatResponse {
        private Long id;
        private String seatNumber;
        private Integer rowNumber;
        private String seatLetter;
        private Booking.SeatClass seatClass;
        private Seat.SeatType seatType;
        private Seat.SeatStatus status;
        private Boolean hasExtraLegroom;
        private Boolean isEmergencyExit;
        private Boolean isNearWindow;
        private Boolean isNearAisle;
        private String passengerName;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SeatMapResponse {
        private Long flightId;
        private String flightNumber;
        private Integer totalRows;
        private String configuration;
        private java.util.List<RowInfo> rows;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RowInfo {
        private Integer rowNumber;
        private Boolean isExitRow;
        private Boolean hasExtraLegroom;
        private Booking.SeatClass seatClass;
        private java.util.List<SeatResponse> seats;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SelectSeatRequest {
        private Long passengerId;
        private Long seatId;
        private String seatNumber;
    }
}
