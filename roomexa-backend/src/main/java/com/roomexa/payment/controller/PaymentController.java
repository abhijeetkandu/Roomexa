package com.roomexa.payment.controller;

import com.roomexa.payment.dto.request.CreatePaymentRequest;
import com.roomexa.payment.dto.response.PaymentResponse;
import com.roomexa.payment.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping
    public ResponseEntity<PaymentResponse> createPayment(
            @Valid @RequestBody CreatePaymentRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(paymentService.createPayment(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPaymentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.getPaymentById(id)
        );
    }

    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<PaymentResponse> getPaymentByBooking(
            @PathVariable Long bookingId) {

        return ResponseEntity.ok(
                paymentService.getPaymentByBooking(bookingId)
        );
    }

    @PatchMapping("/{id}/success")
    public ResponseEntity<PaymentResponse> markPaymentSuccess(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.markPaymentSuccess(id)
        );
    }

    @PatchMapping("/{id}/failed")
    public ResponseEntity<PaymentResponse> markPaymentFailed(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.markPaymentFailed(id)
        );
    }

    @PatchMapping("/{id}/refund")
    public ResponseEntity<PaymentResponse> refundPayment(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.refundPayment(id)
        );
    }

}