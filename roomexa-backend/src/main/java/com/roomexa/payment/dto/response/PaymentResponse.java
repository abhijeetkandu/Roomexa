package com.roomexa.payment.dto.response;

import com.roomexa.payment.enums.PaymentMethod;
import com.roomexa.payment.enums.PaymentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class PaymentResponse {

    private Long id;

    private String transactionId;

    private Long bookingId;

    private BigDecimal amount;

    private PaymentMethod paymentMethod;

    private PaymentStatus paymentStatus;

    private String currency;

    private LocalDateTime createdAt;

}