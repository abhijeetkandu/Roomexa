package com.roomexa.booking.service;

import com.roomexa.booking.dto.request.CreateBookingRequest;
import com.roomexa.booking.dto.response.BookingResponse;

import java.util.List;

public interface BookingService {

    BookingResponse createBooking(CreateBookingRequest request);

    BookingResponse getBookingById(Long id);

    List<BookingResponse> getAllBookings();

    List<BookingResponse> getBookingsByUser(Long userId);

    void cancelBooking(Long id);

    void checkInBooking(Long id);

    void checkOutBooking(Long id);

}