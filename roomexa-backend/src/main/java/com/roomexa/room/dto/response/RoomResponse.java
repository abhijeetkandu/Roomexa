package com.roomexa.room.dto.response;

import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.enums.RoomType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class RoomResponse {

    private Long id;

    private String roomNumber;

    private RoomType roomType;

    private RoomStatus roomStatus;

    private BigDecimal pricePerNight;

    private Integer capacity;

    private Integer floor;

    private String description;

    private Boolean active;

    private Long hotelId;

    private String hotelName;

}