package com.roomexa.hotel.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HotelResponse {

    private Long id;

    private String name;

    private String description;

    private String address;

    private String city;

    private String state;

    private String country;

    private String zipCode;

    private String phone;

    private String email;

    private Integer starRating;

    private String checkInTime;

    private String checkOutTime;

    private Double latitude;

    private Double longitude;

    private Boolean active;

}