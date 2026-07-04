package com.roomexa.room.controller;

import com.roomexa.room.dto.response.RoomImageResponse;
import com.roomexa.room.service.RoomImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/room-images")
@RequiredArgsConstructor
public class RoomImageController {

    private final RoomImageService roomImageService;

    @PostMapping("/{roomId}")
    public ResponseEntity<RoomImageResponse> uploadImage(
            @PathVariable Long roomId,
            @RequestParam("file") MultipartFile file) {

        return ResponseEntity.ok(
                roomImageService.uploadImage(roomId, file)
        );
    }

    @GetMapping("/{roomId}")
    public ResponseEntity<List<RoomImageResponse>> getImages(
            @PathVariable Long roomId) {

        return ResponseEntity.ok(
                roomImageService.getImages(roomId)
        );
    }

    @DeleteMapping("/{imageId}")
    public ResponseEntity<Void> deleteImage(
            @PathVariable Long imageId) {

        roomImageService.deleteImage(imageId);

        return ResponseEntity.noContent().build();
    }

}