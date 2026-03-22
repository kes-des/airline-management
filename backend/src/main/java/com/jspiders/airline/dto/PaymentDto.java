package com.jspiders.airline.dto;

import com.jspiders.airline.entity.Payment;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PaymentDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class InitiatePaymentRequest {
        @NotNull(message = "Booking ID is required")
        private Long bookingId;

        @NotNull(message = "Payment method is required")
        private Payment.PaymentMethod paymentMethod;

        // Card details (for card payments)
        private String cardNumber;
        private String cardExpiry;
        private String cardCvv;
        private String cardHolderName;

        // UPI details
        private String upiId;

        // Net Banking details
        private String bankCode;

        private String returnUrl;
        private String cancelUrl;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ConfirmPaymentRequest {
        @NotBlank(message = "Transaction ID is required")
        private String transactionId;

        private String gatewayTransactionId;
        private String gatewayResponse;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PaymentResponse {
        private Long id;
        private String transactionId;
        private Long bookingId;
        private String bookingReference;
        private BigDecimal amount;
        private String currency;
        private Payment.PaymentMethod paymentMethod;
        private Payment.PaymentStatus status;
        private String cardLastFour;
        private String cardBrand;
        private String upiId;
        private LocalDateTime paymentCompletedAt;
        private Boolean isRefunded;
        private BigDecimal refundedAmount;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PaymentGatewayResponse {
        private String transactionId;
        private String gatewayTransactionId;
        private Boolean success;
        private String message;
        private String redirectUrl;
        private String qrCode;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RefundRequest {
        @NotBlank(message = "Transaction ID is required")
        private String transactionId;

        @Positive(message = "Refund amount must be positive")
        private BigDecimal refundAmount;

        @NotBlank(message = "Refund reason is required")
        private String reason;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RefundResponse {
        private String originalTransactionId;
        private String refundTransactionId;
        private BigDecimal refundedAmount;
        private Payment.PaymentStatus status;
        private LocalDateTime refundedAt;
    }
}
