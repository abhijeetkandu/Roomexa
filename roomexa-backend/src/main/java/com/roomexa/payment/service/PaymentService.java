package com.roomexa.payment.service;

import com.roomexa.payment.dto.request.CreatePaymentRequest;
import com.roomexa.payment.dto.response.PaymentResponse;

public interface PaymentService {

    PaymentResponse createPayment(CreatePaymentRequest request);

    PaymentResponse getPaymentById(Long id);

    PaymentResponse getPaymentByBooking(Long bookingId);

    PaymentResponse markPaymentSuccess(Long id);

    PaymentResponse markPaymentFailed(Long id);

    PaymentResponse refundPayment(Long id);

}