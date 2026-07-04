package com.roomexa.hotel.service.impl;

import com.roomexa.common.constants.HotelMessages;
import com.roomexa.common.exception.custom.HotelNotFoundException;
import com.roomexa.hotel.dto.request.CreateHotelRequest;
import com.roomexa.hotel.dto.request.UpdateHotelRequest;
import com.roomexa.hotel.dto.response.HotelResponse;
import com.roomexa.hotel.dto.response.SearchHotelResponse;
import com.roomexa.hotel.entity.Hotel;
import com.roomexa.hotel.repository.HotelRepository;
import com.roomexa.hotel.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelServiceImpl implements HotelService {

    private final HotelRepository hotelRepository;

    @Override
    public HotelResponse createHotel(CreateHotelRequest request) {

        Hotel hotel = Hotel.builder()
                .name(request.getName())
                .description(request.getDescription())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .country(request.getCountry())
                .zipCode(request.getZipCode())
                .phone(request.getPhone())
                .email(request.getEmail())
                .starRating(request.getStarRating())
                .checkInTime(request.getCheckInTime())
                .checkOutTime(request.getCheckOutTime())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .build();

        hotel = hotelRepository.save(hotel);

        return mapToResponse(hotel);
    }

    @Override
    public List<HotelResponse> getAllHotels() {

        return hotelRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public HotelResponse getHotelById(Long id) {

        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() ->
                        new HotelNotFoundException(
                                HotelMessages.HOTEL_NOT_FOUND));

        return mapToResponse(hotel);
    }

    @Override
    public HotelResponse updateHotel(Long id,
                                     UpdateHotelRequest request) {

        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() ->
                        new HotelNotFoundException(
                                HotelMessages.HOTEL_NOT_FOUND));

        hotel.setName(request.getName());
        hotel.setDescription(request.getDescription());
        hotel.setAddress(request.getAddress());
        hotel.setCity(request.getCity());
        hotel.setState(request.getState());
        hotel.setCountry(request.getCountry());
        hotel.setZipCode(request.getZipCode());
        hotel.setPhone(request.getPhone());
        hotel.setEmail(request.getEmail());
        hotel.setStarRating(request.getStarRating());
        hotel.setCheckInTime(request.getCheckInTime());
        hotel.setCheckOutTime(request.getCheckOutTime());
        hotel.setLatitude(request.getLatitude());
        hotel.setLongitude(request.getLongitude());
        hotel.setActive(request.getActive());

        hotelRepository.save(hotel);

        return mapToResponse(hotel);
    }

    @Override
    public void deleteHotel(Long id) {

        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() ->
                        new HotelNotFoundException(
                                HotelMessages.HOTEL_NOT_FOUND));

        hotelRepository.delete(hotel);
    }

    private HotelResponse mapToResponse(Hotel hotel) {

        return HotelResponse.builder()
                .id(hotel.getId())
                .name(hotel.getName())
                .description(hotel.getDescription())
                .address(hotel.getAddress())
                .city(hotel.getCity())
                .state(hotel.getState())
                .country(hotel.getCountry())
                .zipCode(hotel.getZipCode())
                .phone(hotel.getPhone())
                .email(hotel.getEmail())
                .starRating(hotel.getStarRating())
                .checkInTime(hotel.getCheckInTime())
                .checkOutTime(hotel.getCheckOutTime())
                .latitude(hotel.getLatitude())
                .longitude(hotel.getLongitude())
                .active(hotel.getActive())
                .build();
    }
    @Override
    public Page<SearchHotelResponse> searchByCity(
            String city,
            int page,
            int size) {

        return hotelRepository
                .findByCityContainingIgnoreCase(
                        city,
                        PageRequest.of(page, size)
                )
                .map(this::mapSearch);

    }

    @Override
    public Page<SearchHotelResponse> searchByName(
            String name,
            int page,
            int size) {

        return hotelRepository
                .findByNameContainingIgnoreCase(
                        name,
                        PageRequest.of(page, size)
                )
                .map(this::mapSearch);

    }

    private SearchHotelResponse mapSearch(
            Hotel hotel) {

        return SearchHotelResponse.builder()
                .id(hotel.getId())
                .name(hotel.getName())
                .city(hotel.getCity())
                .state(hotel.getState())
                .country(hotel.getCountry())
                .averageRating(hotel.getAverageRating())
                .totalReviews(hotel.getTotalReviews())
                .build();

    }
}