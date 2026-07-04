package com.roomexa.booking.repository;

import com.roomexa.booking.entity.Booking;
import com.roomexa.booking.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByRoomId(Long roomId);

    List<Booking> findByRoomIdAndBookingStatusNot(
            Long roomId,
            BookingStatus status
    );

    boolean existsByRoomIdAndBookingStatusNotAndCheckInDateLessThanAndCheckOutDateGreaterThan(
            Long roomId,
            BookingStatus status,
            LocalDate checkOutDate,
            LocalDate checkInDate
    );

}