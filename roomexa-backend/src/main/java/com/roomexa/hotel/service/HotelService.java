package com.roomexa.hotel.service;

import com.roomexa.hotel.dto.request.CreateHotelRequest;
import com.roomexa.hotel.dto.request.UpdateHotelRequest;
import com.roomexa.hotel.dto.response.HotelResponse;
import com.roomexa.hotel.dto.response.SearchHotelResponse;
import org.springframework.data.domain.Page;

import java.util.List;

public interface HotelService {

    HotelResponse createHotel(CreateHotelRequest request);

    List<HotelResponse> getAllHotels();

    HotelResponse getHotelById(Long id);

    HotelResponse updateHotel(Long id, UpdateHotelRequest request);

    void deleteHotel(Long id);

    Page<SearchHotelResponse> searchByCity(
            String city,
            int page,
            int size
    );

    Page<SearchHotelResponse> searchByName(
            String name,
            int page,
            int size
    );

}