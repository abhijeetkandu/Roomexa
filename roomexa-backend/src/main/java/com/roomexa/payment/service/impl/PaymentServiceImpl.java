package com.roomexa.payment.service.impl;

import com.roomexa.booking.entity.Booking;
import com.roomexa.booking.enums.BookingStatus;
import com.roomexa.booking.repository.BookingRepository;
import com.roomexa.common.constants.BookingMessages;
import com.roomexa.common.constants.PaymentMessages;
import com.roomexa.common.exception.custom.BookingNotFoundException;
import com.roomexa.common.exception.custom.PaymentAlreadyExistsException;
import com.roomexa.common.exception.custom.PaymentNotFoundException;
import com.roomexa.payment.dto.request.CreatePaymentRequest;
import com.roomexa.payment.dto.response.PaymentResponse;
import com.roomexa.payment.entity.Payment;
import com.roomexa.payment.enums.PaymentStatus;
import com.roomexa.payment.repository.PaymentRepository;
import com.roomexa.payment.service.PaymentService;
import com.roomexa.room.entity.Room;
import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    @Override
    public PaymentResponse createPayment(CreatePaymentRequest request) {

        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                BookingMessages.BOOKING_NOT_FOUND
                        ));

        if (paymentRepository.existsByBookingId(booking.getId())) {
            throw new PaymentAlreadyExistsException(
                    PaymentMessages.PAYMENT_ALREADY_EXISTS
            );
        }

        Payment payment = Payment.builder()
                .transactionId(UUID.randomUUID().toString())
                .booking(booking)
                .amount(booking.getTotalAmount())
                .paymentMethod(request.getPaymentMethod())
                .paymentStatus(PaymentStatus.PENDING)
                .build();

        payment = paymentRepository.save(payment);

        return map(payment);
    }

    @Override
    public PaymentResponse getPaymentById(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new PaymentNotFoundException(
                                PaymentMessages.PAYMENT_NOT_FOUND
                        ));

        return map(payment);
    }

    @Override
    public PaymentResponse getPaymentByBooking(Long bookingId) {

        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() ->
                        new PaymentNotFoundException(
                                PaymentMessages.PAYMENT_NOT_FOUND
                        ));

        return map(payment);
    }

    @Override
    public PaymentResponse markPaymentSuccess(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new PaymentNotFoundException(
                                PaymentMessages.PAYMENT_NOT_FOUND
                        ));

        if (payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
            throw new IllegalStateException(
                    "Payment is already marked as SUCCESS."
            );
        }

        if (payment.getPaymentStatus() == PaymentStatus.REFUNDED) {
            throw new IllegalStateException(
                    "Refunded payment cannot be marked as SUCCESS."
            );
        }

        payment.setPaymentStatus(PaymentStatus.SUCCESS);

        Booking booking = payment.getBooking();
        booking.setBookingStatus(BookingStatus.CONFIRMED);

        Room room = booking.getRoom();
        room.setRoomStatus(RoomStatus.BOOKED);

        bookingRepository.save(booking);
        roomRepository.save(room);
        paymentRepository.save(payment);

        return map(payment);
    }

    @Override
    public PaymentResponse markPaymentFailed(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new PaymentNotFoundException(
                                PaymentMessages.PAYMENT_NOT_FOUND
                        ));

        if (payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
            throw new IllegalStateException(
                    "Successful payment cannot be marked as FAILED."
            );
        }

        if (payment.getPaymentStatus() == PaymentStatus.REFUNDED) {
            throw new IllegalStateException(
                    "Refunded payment cannot be marked as FAILED."
            );
        }

        payment.setPaymentStatus(PaymentStatus.FAILED);

        paymentRepository.save(payment);

        return map(payment);
    }

    @Override
    public PaymentResponse refundPayment(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new PaymentNotFoundException(
                                PaymentMessages.PAYMENT_NOT_FOUND
                        ));

        if (payment.getPaymentStatus() != PaymentStatus.SUCCESS) {
            throw new IllegalStateException(
                    PaymentMessages.INVALID_PAYMENT_STATE
            );
        }

        payment.setPaymentStatus(PaymentStatus.REFUNDED);

        Booking booking = payment.getBooking();
        booking.setBookingStatus(BookingStatus.CANCELLED);

        Room room = booking.getRoom();
        room.setRoomStatus(com.roomexa.room.enums.RoomStatus.AVAILABLE);

        bookingRepository.save(booking);
        roomRepository.save(room);
        paymentRepository.save(payment);

        return map(payment);
    }

    private PaymentResponse map(Payment payment) {

        return PaymentResponse.builder()
                .id(payment.getId())
                .transactionId(payment.getTransactionId())
                .bookingId(payment.getBooking().getId())
                .amount(payment.getAmount())
                .paymentMethod(payment.getPaymentMethod())
                .paymentStatus(payment.getPaymentStatus())
                .currency(payment.getCurrency())
                .createdAt(payment.getCreatedAt())
                .build();
    }

}