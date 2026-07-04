package com.roomexa.admin.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponse {

    private Long totalUsers;

    private Long totalHotels;

    private Long totalRooms;

    private Long totalBookings;

    private Long totalAvailableRooms;

    private Long totalBookedRooms;

}