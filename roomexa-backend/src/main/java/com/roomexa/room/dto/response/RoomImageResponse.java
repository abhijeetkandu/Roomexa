package com.roomexa.room.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RoomImageResponse {

    private Long id;

    private String fileName;

    private String imageUrl;

    private Boolean thumbnail;

}