package com.roomexa.room.service.impl;

import com.roomexa.common.constants.RoomMessages;
import com.roomexa.common.exception.custom.HotelNotFoundException;
import com.roomexa.common.exception.custom.RoomAlreadyExistsException;
import com.roomexa.common.exception.custom.RoomNotFoundException;
import com.roomexa.hotel.entity.Hotel;
import com.roomexa.hotel.repository.HotelRepository;
import com.roomexa.room.dto.request.CreateRoomRequest;
import com.roomexa.room.dto.request.UpdateRoomRequest;
import com.roomexa.room.dto.response.RoomResponse;
import com.roomexa.room.dto.response.RoomSearchResponse;
import com.roomexa.room.entity.Room;
import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.enums.RoomType;
import com.roomexa.room.repository.RoomRepository;
import com.roomexa.room.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements RoomService {

    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;

    @Override
    public RoomResponse createRoom(CreateRoomRequest request) {

        Hotel hotel = hotelRepository.findById(request.getHotelId())
                .orElseThrow(() ->
                        new HotelNotFoundException("Hotel not found."));

        if (roomRepository.existsByHotelIdAndRoomNumber(
                hotel.getId(),
                request.getRoomNumber())) {

            throw new RoomAlreadyExistsException(
                    RoomMessages.ROOM_ALREADY_EXISTS);
        }

        Room room = Room.builder()
                .roomNumber(request.getRoomNumber())
                .roomType(request.getRoomType())
                .roomStatus(RoomStatus.AVAILABLE)
                .pricePerNight(request.getPricePerNight())
                .capacity(request.getCapacity())
                .floor(request.getFloor())
                .description(request.getDescription())
                .hotel(hotel)
                .build();

        room = roomRepository.save(room);

        return map(room);
    }

    @Override
    public List<RoomResponse> getAllRooms() {

        return roomRepository.findAll()
                .stream()
                .map(this::map)
                .toList();
    }

    @Override
    public RoomResponse getRoomById(Long id) {

        return map(roomRepository.findById(id)
                .orElseThrow(() ->
                        new RoomNotFoundException(
                                RoomMessages.ROOM_NOT_FOUND)));
    }

    @Override
    public RoomResponse updateRoom(Long id,
                                   UpdateRoomRequest request) {

        Room room = roomRepository.findById(id)
                .orElseThrow(() ->
                        new RoomNotFoundException(
                                RoomMessages.ROOM_NOT_FOUND));

        room.setRoomNumber(request.getRoomNumber());
        room.setRoomType(request.getRoomType());
        room.setRoomStatus(request.getRoomStatus());
        room.setPricePerNight(request.getPricePerNight());
        room.setCapacity(request.getCapacity());
        room.setFloor(request.getFloor());
        room.setDescription(request.getDescription());
        room.setActive(request.getActive());

        roomRepository.save(room);

        return map(room);
    }

    @Override
    public void deleteRoom(Long id) {

        Room room = roomRepository.findById(id)
                .orElseThrow(() ->
                        new RoomNotFoundException(
                                RoomMessages.ROOM_NOT_FOUND));

        roomRepository.delete(room);
    }

    private RoomResponse map(Room room) {

        return RoomResponse.builder()
                .id(room.getId())
                .roomNumber(room.getRoomNumber())
                .roomType(room.getRoomType())
                .roomStatus(room.getRoomStatus())
                .pricePerNight(room.getPricePerNight())
                .capacity(room.getCapacity())
                .floor(room.getFloor())
                .description(room.getDescription())
                .active(room.getActive())
                .hotelId(room.getHotel().getId())
                .hotelName(room.getHotel().getName())
                .build();
    }
    private RoomSearchResponse mapSearch(Room room){

        return RoomSearchResponse.builder()
                .id(room.getId())
                .roomNumber(room.getRoomNumber())
                .roomType(room.getRoomType())
                .roomStatus(room.getRoomStatus())
                .pricePerNight(room.getPricePerNight())
                .capacity(room.getCapacity())
                .floor(room.getFloor())
                .hotelId(room.getHotel().getId())
                .hotelName(room.getHotel().getName())
                .build();

    }
    @Override
    public List<RoomSearchResponse> searchByRoomType(
            RoomType roomType){

        return roomRepository.findByRoomType(roomType)
                .stream()
                .map(this::mapSearch)
                .toList();

    }

    @Override
    public List<RoomSearchResponse> searchByCapacity(
            Integer capacity){

        return roomRepository.findByCapacityGreaterThanEqual(capacity)
                .stream()
                .map(this::mapSearch)
                .toList();

    }

    @Override
    public List<RoomSearchResponse> searchByPrice(
            BigDecimal minPrice,
            BigDecimal maxPrice){

        return roomRepository.findByPricePerNightBetween(
                        minPrice,
                        maxPrice)
                .stream()
                .map(this::mapSearch)
                .toList();

    }

    @Override
    public List<RoomSearchResponse> availableRooms(){

        return roomRepository.findByRoomStatus(
                        RoomStatus.AVAILABLE)
                .stream()
                .map(this::mapSearch)
                .toList();

    }

    @Override
    public List<RoomSearchResponse> getHotelRooms(
            Long hotelId){

        return roomRepository.findByHotelId(hotelId)
                .stream()
                .map(this::mapSearch)
                .toList();

    }
}