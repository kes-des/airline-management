package com.jspiders.airline.controller;

import com.jspiders.airline.dto.PaymentDto;
import com.jspiders.airline.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Tag(name = "Payments", description = "Payment processing APIs")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/initiate")
    @Operation(summary = "Initiate payment for a booking")
    public ResponseEntity<PaymentDto.PaymentGatewayResponse> initiatePayment(
            @Valid @RequestBody PaymentDto.InitiatePaymentRequest request) {
        PaymentDto.PaymentGatewayResponse response = paymentService.initiatePayment(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/confirm")
    @Operation(summary = "Confirm payment after gateway callback")
    public ResponseEntity<PaymentDto.PaymentResponse> confirmPayment(
            @Valid @RequestBody PaymentDto.ConfirmPaymentRequest request) {
        PaymentDto.PaymentResponse response = paymentService.confirmPayment(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{transactionId}/status")
    @Operation(summary = "Get payment status")
    public ResponseEntity<PaymentDto.PaymentResponse> getPaymentStatus(
            @PathVariable String transactionId) {
        PaymentDto.PaymentResponse response = paymentService.getPaymentStatus(transactionId);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/refund")
    @Operation(summary = "Process refund for a payment")
    public ResponseEntity<PaymentDto.RefundResponse> processRefund(
            @Valid @RequestBody PaymentDto.RefundRequest request) {
        PaymentDto.RefundResponse response = paymentService.processRefund(request);
        return ResponseEntity.ok(response);
    }
}
