package com.roomexa.booking.dto.response;

import com.roomexa.booking.enums.BookingStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
public class BookingResponse {

    private Long id;

    private Long userId;

    private String customerName;

    private Long roomId;

    private String roomNumber;

    private Long hotelId;

    private String hotelName;

    private LocalDate checkInDate;

    private LocalDate checkOutDate;

    private Integer totalGuests;

    private BigDecimal totalAmount;

    private BookingStatus bookingStatus;

}