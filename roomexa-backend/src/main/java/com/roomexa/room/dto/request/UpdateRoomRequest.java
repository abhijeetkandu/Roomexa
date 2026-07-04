package com.roomexa.room.dto.request;

import com.roomexa.room.enums.RoomStatus;
import com.roomexa.room.enums.RoomType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class UpdateRoomRequest {

    @NotBlank
    private String roomNumber;

    @NotNull
    private RoomType roomType;

    @NotNull
    private RoomStatus roomStatus;

    @NotNull
    @DecimalMin("0.0")
    private BigDecimal pricePerNight;

    @NotNull
    @Min(1)
    private Integer capacity;

    @NotNull
    @Min(0)
    private Integer floor;

    private String description;

    @NotNull
    private Boolean active;

}