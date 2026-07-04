package com.roomexa.admin.service.impl;

import com.roomexa.admin.dto.response.DashboardResponse;
import com.roomexa.admin.service.AdminService;
import com.roomexa.booking.repository.BookingRepository;
import com.roomexa.hotel.repository.HotelRepository;
import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.repository.RoomRepository;
import com.roomexa.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;

    @Override
    public DashboardResponse getDashboard() {

        return DashboardResponse.builder()
                .totalUsers(userRepository.count())
                .totalHotels(hotelRepository.count())
                .totalRooms(roomRepository.count())
                .totalBookings(bookingRepository.count())
                .totalAvailableRooms(
                        roomRepository.countByRoomStatus(
                                RoomStatus.AVAILABLE))
                .totalBookedRooms(
                        roomRepository.countByRoomStatus(
                                RoomStatus.BOOKED))
                .build();

    }

}