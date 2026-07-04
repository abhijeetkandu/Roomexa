package com.roomexa.room.service.impl;

import com.roomexa.common.exception.custom.RoomNotFoundException;
import com.roomexa.room.dto.response.RoomImageResponse;
import com.roomexa.room.entity.Room;
import com.roomexa.room.entity.RoomImage;
import com.roomexa.room.repository.RoomImageRepository;
import com.roomexa.room.repository.RoomRepository;
import com.roomexa.room.service.RoomImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RoomImageServiceImpl implements RoomImageService {

    private final RoomRepository roomRepository;
    private final RoomImageRepository roomImageRepository;

    private static final String UPLOAD_DIR = "uploads/rooms/";

    @Override
    public RoomImageResponse uploadImage(
            Long roomId,
            MultipartFile file) {

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() ->
                        new RoomNotFoundException("Room not found."));

        try {

            Files.createDirectories(Paths.get(UPLOAD_DIR));

            String extension = StringUtils.getFilenameExtension(
                    file.getOriginalFilename());

            String fileName = UUID.randomUUID() + "." + extension;

            Path path = Paths.get(UPLOAD_DIR, fileName);

            Files.copy(
                    file.getInputStream(),
                    path,
                    StandardCopyOption.REPLACE_EXISTING
            );

            RoomImage image = RoomImage.builder()
                    .fileName(fileName)
                    .fileType(file.getContentType())
                    .imageUrl("/uploads/rooms/" + fileName)
                    .room(room)
                    .build();

            image = roomImageRepository.save(image);

            return RoomImageResponse.builder()
                    .id(image.getId())
                    .fileName(image.getFileName())
                    .imageUrl(image.getImageUrl())
                    .thumbnail(image.getThumbnail())
                    .build();

        } catch (IOException e) {

            throw new RuntimeException("Image upload failed.");

        }

    }

    @Override
    public List<RoomImageResponse> getImages(Long roomId) {

        return roomImageRepository.findByRoomId(roomId)
                .stream()
                .map(image -> RoomImageResponse.builder()
                        .id(image.getId())
                        .fileName(image.getFileName())
                        .imageUrl(image.getImageUrl())
                        .thumbnail(image.getThumbnail())
                        .build())
                .toList();

    }

    @Override
    public void deleteImage(Long imageId) {

        RoomImage image = roomImageRepository.findById(imageId)
                .orElseThrow(() ->
                        new RuntimeException("Image not found."));

        try {

            Files.deleteIfExists(
                    Paths.get(
                            UPLOAD_DIR,
                            image.getFileName()
                    )
            );

        } catch (IOException ignored) {
        }

        roomImageRepository.delete(image);

    }

}