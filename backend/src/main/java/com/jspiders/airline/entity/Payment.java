package com.jspiders.airline.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "payments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String transactionId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(nullable = false)
    private String currency = "INR";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentMethod paymentMethod;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus status = PaymentStatus.PENDING;

    private String gatewayTransactionId;
    private String gatewayResponse;

    // Card Details (masked)
    private String cardLastFour;
    private String cardBrand;
    private String cardHolderName;

    // UPI Details
    private String upiId;

    // Bank Details
    private String bankName;
    private String bankAccountLast4;

    private String failureReason;
    private Integer retryCount = 0;

    private LocalDateTime paymentInitiatedAt;
    private LocalDateTime paymentCompletedAt;

    // Refund Details
    private Boolean isRefunded = false;
    private BigDecimal refundedAmount;
    private String refundTransactionId;
    private LocalDateTime refundedAt;
    private String refundReason;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @PrePersist
    public void generateTransactionId() {
        if (transactionId == null) {
            transactionId = "TXN" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase();
        }
        if (paymentInitiatedAt == null) {
            paymentInitiatedAt = LocalDateTime.now();
        }
    }

    public enum PaymentMethod {
        CREDIT_CARD, DEBIT_CARD, UPI, NET_BANKING, WALLET, EMI
    }

    public enum PaymentStatus {
        PENDING, PROCESSING, COMPLETED, FAILED, REFUNDED, PARTIALLY_REFUNDED, CANCELLED
    }
}
