package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByTransactionId(String transactionId);

    Optional<Payment> findByBookingId(Long bookingId);

    Optional<Payment> findByGatewayTransactionId(String gatewayTransactionId);

    List<Payment> findByStatus(Payment.PaymentStatus status);

    List<Payment> findByPaymentMethod(Payment.PaymentMethod method);

    @Query("SELECT p FROM Payment p WHERE p.status = 'PENDING' AND p.paymentInitiatedAt < :cutoffTime")
    List<Payment> findStalePendingPayments(LocalDateTime cutoffTime);

    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = 'COMPLETED' AND p.paymentCompletedAt BETWEEN :start AND :end")
    BigDecimal calculateRevenueForPeriod(LocalDateTime start, LocalDateTime end);

    @Query("SELECT SUM(p.refundedAmount) FROM Payment p WHERE p.isRefunded = true AND p.refundedAt BETWEEN :start AND :end")
    BigDecimal calculateRefundsForPeriod(LocalDateTime start, LocalDateTime end);

    @Query("SELECT p.paymentMethod, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.status = 'COMPLETED' GROUP BY p.paymentMethod")
    List<Object[]> getPaymentMethodStatistics();
}
