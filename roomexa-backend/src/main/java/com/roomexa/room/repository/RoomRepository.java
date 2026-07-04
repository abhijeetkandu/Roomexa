package com.roomexa.room.repository;

import com.roomexa.room.entity.Room;
import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.enums.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {

    boolean existsByHotelIdAndRoomNumber(
            Long hotelId,
            String roomNumber
    );

    List<Room> findByRoomType(RoomType roomType);

    List<Room> findByCapacityGreaterThanEqual(Integer capacity);

    List<Room> findByPricePerNightBetween(
            BigDecimal minPrice,
            BigDecimal maxPrice
    );

    List<Room> findByRoomStatus(RoomStatus roomStatus);

    List<Room> findByHotelId(Long hotelId);

    long countByRoomStatus(RoomStatus roomStatus);
}