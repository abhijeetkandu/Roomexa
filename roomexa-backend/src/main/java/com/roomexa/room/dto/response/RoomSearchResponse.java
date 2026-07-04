package com.roomexa.room.dto.response;

import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.enums.RoomType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class RoomSearchResponse {

    private Long id;

    private String roomNumber;

    private RoomType roomType;

    private RoomStatus roomStatus;

    private BigDecimal pricePerNight;

    private Integer capacity;

    private Integer floor;

    private Long hotelId;

    private String hotelName;

}