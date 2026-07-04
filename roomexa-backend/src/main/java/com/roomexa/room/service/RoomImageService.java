package com.roomexa.room.service;

import com.roomexa.room.dto.response.RoomImageResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface RoomImageService {

    RoomImageResponse uploadImage(
            Long roomId,
            MultipartFile file
    );

    List<RoomImageResponse> getImages(
            Long roomId
    );

    void deleteImage(Long imageId);

}