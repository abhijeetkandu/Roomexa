package com.roomexa.hotel.service;

import com.roomexa.hotel.dto.response.HotelImageResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface HotelImageService {

    HotelImageResponse uploadImage(
            Long hotelId,
            MultipartFile file
    );

    List<HotelImageResponse> getImages(
            Long hotelId
    );

    void deleteImage(Long imageId);

}