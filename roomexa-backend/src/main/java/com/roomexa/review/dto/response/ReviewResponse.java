package com.roomexa.review.dto.response;

import com.roomexa.review.enums.Rating;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReviewResponse {

    private Long id;

    private Long hotelId;

    private String hotelName;

    private Long userId;

    private String customerName;

    private Rating rating;

    private String review;

}