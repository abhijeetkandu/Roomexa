package com.roomexa.booking.service.impl;

import com.roomexa.booking.dto.request.CreateBookingRequest;
import com.roomexa.booking.dto.response.BookingResponse;
import com.roomexa.booking.entity.Booking;
import com.roomexa.booking.enums.BookingStatus;
import com.roomexa.booking.repository.BookingRepository;
import com.roomexa.booking.service.BookingService;
import com.roomexa.common.constants.BookingMessages;
import com.roomexa.common.exception.custom.BookingNotFoundException;
import com.roomexa.common.exception.custom.RoomAlreadyBookedException;
import com.roomexa.common.exception.custom.RoomNotFoundException;
import com.roomexa.common.exception.custom.UserNotFoundException;
import com.roomexa.room.entity.Room;
import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.repository.RoomRepository;
import com.roomexa.user.entity.User;
import com.roomexa.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    @Override
    public BookingResponse createBooking(CreateBookingRequest request) {

        if (!request.getCheckOutDate().isAfter(request.getCheckInDate())) {
            throw new IllegalArgumentException(
                    BookingMessages.INVALID_BOOKING_DATES
            );
        }

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() ->
                        new RoomNotFoundException(
                                BookingMessages.ROOM_NOT_FOUND
                        ));

        boolean alreadyBooked =
                bookingRepository
                        .existsByRoomIdAndBookingStatusNotAndCheckInDateLessThanAndCheckOutDateGreaterThan(
                                room.getId(),
                                BookingStatus.CANCELLED,
                                request.getCheckOutDate(),
                                request.getCheckInDate()
                        );

        if (alreadyBooked) {
            throw new RoomAlreadyBookedException(
                    BookingMessages.ROOM_ALREADY_BOOKED
            );
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new UserNotFoundException(
                                BookingMessages.USER_NOT_FOUND
                        ));

        long nights = ChronoUnit.DAYS.between(
                request.getCheckInDate(),
                request.getCheckOutDate()
        );

        BigDecimal totalAmount = room.getPricePerNight()
                .multiply(BigDecimal.valueOf(nights));

        Booking booking = Booking.builder()
                .room(room)
                .user(user)
                .checkInDate(request.getCheckInDate())
                .checkOutDate(request.getCheckOutDate())
                .totalGuests(request.getTotalGuests())
                .totalAmount(totalAmount)
                .bookingStatus(BookingStatus.CONFIRMED)
                .build();

        booking = bookingRepository.save(booking);

        room.setRoomStatus(RoomStatus.BOOKED);
        roomRepository.save(room);

        return map(booking);
    }

    @Override
    public BookingResponse getBookingById(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                BookingMessages.BOOKING_NOT_FOUND
                        ));

        return map(booking);
    }

    @Override
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .map(this::map)
                .toList();
    }

    @Override
    public List<BookingResponse> getBookingsByUser(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::map)
                .toList();
    }
    @Override
    public void cancelBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                BookingMessages.BOOKING_NOT_FOUND
                        ));

        if (booking.getBookingStatus() == BookingStatus.CHECKED_OUT) {
            throw new IllegalArgumentException(
                    "Checked-out booking cannot be cancelled."
            );
        }

        booking.setBookingStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);

        Room room = booking.getRoom();
        room.setRoomStatus(RoomStatus.AVAILABLE);
        roomRepository.save(room);
    }

    @Override
    public void checkInBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                BookingMessages.BOOKING_NOT_FOUND
                        ));

        if (booking.getBookingStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalArgumentException(
                    "Only confirmed bookings can be checked in."
            );
        }

        booking.setBookingStatus(BookingStatus.CHECKED_IN);
        bookingRepository.save(booking);
    }

    @Override
    public void checkOutBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                BookingMessages.BOOKING_NOT_FOUND
                        ));

        if (booking.getBookingStatus() != BookingStatus.CHECKED_IN) {
            throw new IllegalArgumentException(
                    "Only checked-in bookings can be checked out."
            );
        }

        booking.setBookingStatus(BookingStatus.CHECKED_OUT);
        bookingRepository.save(booking);

        Room room = booking.getRoom();
        room.setRoomStatus(RoomStatus.AVAILABLE);
        roomRepository.save(room);
    }

    private BookingResponse map(Booking booking) {

        return BookingResponse.builder()
                .id(booking.getId())
                .userId(booking.getUser().getId())
                .customerName(
                        booking.getUser().getFirstName() + " "
                                + booking.getUser().getLastName()
                )
                .roomId(booking.getRoom().getId())
                .roomNumber(booking.getRoom().getRoomNumber())
                .hotelId(booking.getRoom().getHotel().getId())
                .hotelName(booking.getRoom().getHotel().getName())
                .checkInDate(booking.getCheckInDate())
                .checkOutDate(booking.getCheckOutDate())
                .totalGuests(booking.getTotalGuests())
                .totalAmount(booking.getTotalAmount())
                .bookingStatus(booking.getBookingStatus())
                .build();
    }

}