package com.roomexa.room.controller;

import com.roomexa.room.dto.request.CreateRoomRequest;
import com.roomexa.room.dto.request.UpdateRoomRequest;
import com.roomexa.room.dto.response.RoomResponse;
import com.roomexa.room.dto.response.RoomSearchResponse;
import com.roomexa.room.enums.RoomType;
import com.roomexa.room.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;

    @PostMapping
    public ResponseEntity<RoomResponse> createRoom(
            @Valid @RequestBody CreateRoomRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(roomService.createRoom(request));
    }

    @GetMapping
    public ResponseEntity<List<RoomResponse>> getAllRooms() {

        return ResponseEntity.ok(roomService.getAllRooms());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoomResponse> getRoomById(
            @PathVariable Long id) {

        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoomResponse> updateRoom(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRoomRequest request) {

        return ResponseEntity.ok(
                roomService.updateRoom(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRoom(
            @PathVariable Long id) {

        roomService.deleteRoom(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search/type")
    public ResponseEntity<List<RoomSearchResponse>>
    searchByType(
            @RequestParam RoomType roomType){

        return ResponseEntity.ok(
                roomService.searchByRoomType(roomType));

    }

    @GetMapping("/search/capacity")
    public ResponseEntity<List<RoomSearchResponse>>
    searchByCapacity(
            @RequestParam Integer capacity){

        return ResponseEntity.ok(
                roomService.searchByCapacity(capacity));

    }

    @GetMapping("/search/price")
    public ResponseEntity<List<RoomSearchResponse>>
    searchByPrice(

            @RequestParam BigDecimal min,

            @RequestParam BigDecimal max){

        return ResponseEntity.ok(
                roomService.searchByPrice(min,max));

    }

    @GetMapping("/available")
    public ResponseEntity<List<RoomSearchResponse>>
    availableRooms(){

        return ResponseEntity.ok(
                roomService.availableRooms());

    }

    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<List<RoomSearchResponse>>
    hotelRooms(
            @PathVariable Long hotelId){

        return ResponseEntity.ok(
                roomService.getHotelRooms(hotelId));

    }
}