package com.roomexa.hotel.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SearchHotelResponse {

    private Long id;

    private String name;

    private String city;

    private String state;

    private String country;

    private Double averageRating;

    private Integer totalReviews;

}