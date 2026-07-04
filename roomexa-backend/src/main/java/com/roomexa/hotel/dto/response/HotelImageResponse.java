package com.roomexa.hotel.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HotelImageResponse {
    private Long id;

    private String fileName;

    private String imageUrl;

    private Boolean thumbnail;
}
