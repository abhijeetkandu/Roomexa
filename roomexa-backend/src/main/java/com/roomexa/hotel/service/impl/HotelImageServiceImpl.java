package com.roomexa.hotel.service.impl;

import com.roomexa.common.exception.custom.HotelNotFoundException;
import com.roomexa.hotel.dto.response.HotelImageResponse;
import com.roomexa.hotel.entity.Hotel;
import com.roomexa.hotel.entity.HotelImage;
import com.roomexa.hotel.repository.HotelImageRepository;
import com.roomexa.hotel.repository.HotelRepository;
import com.roomexa.hotel.service.HotelImageService;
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
public class HotelImageServiceImpl implements HotelImageService {

    private final HotelRepository hotelRepository;
    private final HotelImageRepository hotelImageRepository;

    private static final String UPLOAD_DIR = "uploads/hotels/";

    @Override
    public HotelImageResponse uploadImage(Long hotelId,
                                          MultipartFile file) {

        Hotel hotel = hotelRepository.findById(hotelId)
                .orElseThrow(() ->
                        new HotelNotFoundException("Hotel not found."));

        try {

            Files.createDirectories(Paths.get(UPLOAD_DIR));

            String extension = StringUtils.getFilenameExtension(
                    file.getOriginalFilename());

            String fileName = UUID.randomUUID() + "." + extension;

            Path path = Paths.get(UPLOAD_DIR, fileName);

            Files.copy(file.getInputStream(),
                    path,
                    StandardCopyOption.REPLACE_EXISTING);

            HotelImage image = HotelImage.builder()
                    .fileName(fileName)
                    .fileType(file.getContentType())
                    .imageUrl("/uploads/hotels/" + fileName)
                    .hotel(hotel)
                    .build();

            hotelImageRepository.save(image);

            return HotelImageResponse.builder()
                    .id(image.getId())
                    .fileName(image.getFileName())
                    .imageUrl(image.getImageUrl())
                    .thumbnail(image.getThumbnail())
                    .build();

        } catch (IOException e) {

            throw new RuntimeException("Failed to upload image.");

        }

    }

    @Override
    public List<HotelImageResponse> getImages(Long hotelId) {

        return hotelImageRepository.findByHotelId(hotelId)
                .stream()
                .map(image -> HotelImageResponse.builder()
                        .id(image.getId())
                        .fileName(image.getFileName())
                        .imageUrl(image.getImageUrl())
                        .thumbnail(image.getThumbnail())
                        .build())
                .toList();

    }

    @Override
    public void deleteImage(Long imageId) {

        HotelImage image = hotelImageRepository.findById(imageId)
                .orElseThrow(() ->
                        new RuntimeException("Image not found."));

        try {

            Files.deleteIfExists(
                    Paths.get("uploads/hotels/",
                            image.getFileName()));

        } catch (IOException ignored) {
        }

        hotelImageRepository.delete(image);

    }

}