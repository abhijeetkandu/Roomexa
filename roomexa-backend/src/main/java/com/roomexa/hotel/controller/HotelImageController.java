package com.roomexa.hotel.controller;

import com.roomexa.hotel.dto.response.HotelImageResponse;
import com.roomexa.hotel.service.HotelImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/hotel-images")
@RequiredArgsConstructor
public class HotelImageController {

    private final HotelImageService hotelImageService;

    @PostMapping("/{hotelId}")
    public ResponseEntity<HotelImageResponse> uploadImage(
            @PathVariable Long hotelId,
            @RequestParam("file") MultipartFile file) {

        return ResponseEntity.ok(
                hotelImageService.uploadImage(hotelId, file));
    }

    @GetMapping("/{hotelId}")
    public ResponseEntity<List<HotelImageResponse>> getImages(
            @PathVariable Long hotelId) {

        return ResponseEntity.ok(
                hotelImageService.getImages(hotelId));
    }

    @DeleteMapping("/{imageId}")
    public ResponseEntity<Void> deleteImage(
            @PathVariable Long imageId) {

        hotelImageService.deleteImage(imageId);

        return ResponseEntity.noContent().build();
    }

}