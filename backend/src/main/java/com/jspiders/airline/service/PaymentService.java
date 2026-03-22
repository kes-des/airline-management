package com.jspiders.airline.service;

import com.jspiders.airline.dto.PaymentDto;
import com.jspiders.airline.entity.Booking;
import com.jspiders.airline.entity.Payment;
import com.jspiders.airline.exception.BadRequestException;
import com.jspiders.airline.exception.PaymentException;
import com.jspiders.airline.exception.ResourceNotFoundException;
import com.jspiders.airline.repository.BookingRepository;
import com.jspiders.airline.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final BookingService bookingService;

    @Transactional
    public PaymentDto.PaymentGatewayResponse initiatePayment(PaymentDto.InitiatePaymentRequest request) {
        log.info("Initiating payment for booking: {}", request.getBookingId());

        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", request.getBookingId()));

        if (booking.getStatus() != Booking.BookingStatus.PENDING) {
            throw new PaymentException("Booking is not in pending status");
        }

        if (booking.getBookingExpiryTime().isBefore(LocalDateTime.now())) {
            throw new PaymentException("Booking has expired");
        }

        // Check if payment already exists
        if (paymentRepository.findByBookingId(booking.getId()).isPresent()) {
            throw new PaymentException("Payment already initiated for this booking");
        }

        Payment payment = Payment.builder()
                .booking(booking)
                .amount(booking.getTotalAmount())
                .paymentMethod(request.getPaymentMethod())
                .status(Payment.PaymentStatus.PENDING)
                .build();

        // Store masked card details if applicable
        if (request.getCardNumber() != null) {
            payment.setCardLastFour(request.getCardNumber().substring(request.getCardNumber().length() - 4));
            payment.setCardHolderName(request.getCardHolderName());
            // In real implementation, detect card brand
            payment.setCardBrand(detectCardBrand(request.getCardNumber()));
        }

        if (request.getUpiId() != null) {
            payment.setUpiId(request.getUpiId());
        }

        Payment savedPayment = paymentRepository.save(payment);

        // In real implementation, call payment gateway
        // For demo, return simulated response
        return PaymentDto.PaymentGatewayResponse.builder()
                .transactionId(savedPayment.getTransactionId())
                .success(true)
                .message("Payment initiated successfully")
                .redirectUrl(request.getReturnUrl() + "?txnId=" + savedPayment.getTransactionId())
                .build();
    }

    @Transactional
    public PaymentDto.PaymentResponse confirmPayment(PaymentDto.ConfirmPaymentRequest request) {
        log.info("Confirming payment: {}", request.getTransactionId());

        Payment payment = paymentRepository.findByTransactionId(request.getTransactionId())
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "transactionId", request.getTransactionId()));

        if (payment.getStatus() != Payment.PaymentStatus.PENDING) {
            throw new PaymentException("Payment is not in pending status");
        }

        // Update payment status
        payment.setStatus(Payment.PaymentStatus.COMPLETED);
        payment.setGatewayTransactionId(request.getGatewayTransactionId());
        payment.setGatewayResponse(request.getGatewayResponse());
        payment.setPaymentCompletedAt(LocalDateTime.now());

        Payment savedPayment = paymentRepository.save(payment);

        // Confirm booking
        bookingService.confirmBooking(payment.getBooking().getId());

        log.info("Payment completed: {}", savedPayment.getTransactionId());

        return mapToPaymentResponse(savedPayment);
    }

    @Transactional
    public PaymentDto.PaymentResponse failPayment(String transactionId, String reason) {
        Payment payment = paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "transactionId", transactionId));

        payment.setStatus(Payment.PaymentStatus.FAILED);
        payment.setFailureReason(reason);
        payment.setRetryCount(payment.getRetryCount() + 1);

        Payment savedPayment = paymentRepository.save(payment);

        return mapToPaymentResponse(savedPayment);
    }

    public PaymentDto.PaymentResponse getPaymentStatus(String transactionId) {
        Payment payment = paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "transactionId", transactionId));

        return mapToPaymentResponse(payment);
    }

    @Transactional
    public PaymentDto.RefundResponse processRefund(PaymentDto.RefundRequest request) {
        log.info("Processing refund for transaction: {}", request.getTransactionId());

        Payment payment = paymentRepository.findByTransactionId(request.getTransactionId())
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "transactionId", request.getTransactionId()));

        if (payment.getStatus() != Payment.PaymentStatus.COMPLETED) {
            throw new PaymentException("Cannot refund non-completed payment");
        }

        if (payment.getIsRefunded()) {
            throw new PaymentException("Payment already refunded");
        }

        if (request.getRefundAmount().compareTo(payment.getAmount()) > 0) {
            throw new BadRequestException("Refund amount cannot exceed payment amount");
        }

        // In real implementation, call payment gateway for refund
        payment.setIsRefunded(true);
        payment.setRefundedAmount(request.getRefundAmount());
        payment.setRefundReason(request.getReason());
        payment.setRefundedAt(LocalDateTime.now());
        payment.setRefundTransactionId("REF" + System.currentTimeMillis());

        if (request.getRefundAmount().compareTo(payment.getAmount()) == 0) {
            payment.setStatus(Payment.PaymentStatus.REFUNDED);
        } else {
            payment.setStatus(Payment.PaymentStatus.PARTIALLY_REFUNDED);
        }

        Payment savedPayment = paymentRepository.save(payment);

        return PaymentDto.RefundResponse.builder()
                .originalTransactionId(savedPayment.getTransactionId())
                .refundTransactionId(savedPayment.getRefundTransactionId())
                .refundedAmount(savedPayment.getRefundedAmount())
                .status(savedPayment.getStatus())
                .refundedAt(savedPayment.getRefundedAt())
                .build();
    }

    private String detectCardBrand(String cardNumber) {
        if (cardNumber.startsWith("4")) return "VISA";
        if (cardNumber.startsWith("5")) return "MASTERCARD";
        if (cardNumber.startsWith("37") || cardNumber.startsWith("34")) return "AMEX";
        if (cardNumber.startsWith("6")) return "DISCOVER";
        return "UNKNOWN";
    }

    private PaymentDto.PaymentResponse mapToPaymentResponse(Payment payment) {
        return PaymentDto.PaymentResponse.builder()
                .id(payment.getId())
                .transactionId(payment.getTransactionId())
                .bookingId(payment.getBooking().getId())
                .bookingReference(payment.getBooking().getBookingReference())
                .amount(payment.getAmount())
                .currency(payment.getCurrency())
                .paymentMethod(payment.getPaymentMethod())
                .status(payment.getStatus())
                .cardLastFour(payment.getCardLastFour())
                .cardBrand(payment.getCardBrand())
                .upiId(payment.getUpiId())
                .paymentCompletedAt(payment.getPaymentCompletedAt())
                .isRefunded(payment.getIsRefunded())
                .refundedAmount(payment.getRefundedAmount())
                .build();
    }
}
