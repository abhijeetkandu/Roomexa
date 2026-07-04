package com.roomexa.room.service;

import com.roomexa.room.dto.request.CreateRoomRequest;
import com.roomexa.room.dto.request.UpdateRoomRequest;
import com.roomexa.room.dto.response.RoomResponse;
import com.roomexa.room.dto.response.RoomSearchResponse;
import com.roomexa.room.enums.RoomType;

import java.math.BigDecimal;
import java.util.List;

public interface RoomService {

    RoomResponse createRoom(CreateRoomRequest request);

    List<RoomResponse> getAllRooms();

    RoomResponse getRoomById(Long id);

    RoomResponse updateRoom(Long id, UpdateRoomRequest request);

    void deleteRoom(Long id);

    List<RoomSearchResponse> searchByRoomType(RoomType roomType);

    List<RoomSearchResponse> searchByCapacity(Integer capacity);

    List<RoomSearchResponse> searchByPrice(
            BigDecimal minPrice,
            BigDecimal maxPrice
    );

    List<RoomSearchResponse> availableRooms();

    List<RoomSearchResponse> getHotelRooms(Long hotelId);

}