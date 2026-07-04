package com.roomexa.hotel.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class UpdateHotelRequest {

    @NotBlank
    private String name;

    private String description;

    @NotBlank
    private String address;

    @NotBlank
    private String city;

    @NotBlank
    private String state;

    @NotBlank
    private String country;

    @NotBlank
    private String zipCode;

    @NotBlank
    private String phone;

    @Email
    @NotBlank
    private String email;

    @Min(1)
    @Max(5)
    private Integer starRating;

    @NotBlank
    private String checkInTime;

    @NotBlank
    private String checkOutTime;

    private Double latitude;

    private Double longitude;

    private Boolean active;

}