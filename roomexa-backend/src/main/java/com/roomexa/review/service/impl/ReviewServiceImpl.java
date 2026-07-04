package com.roomexa.review.service.impl;

import com.roomexa.booking.entity.Booking;
import com.roomexa.booking.enums.BookingStatus;
import com.roomexa.booking.repository.BookingRepository;
import com.roomexa.common.constants.ReviewMessages;
import com.roomexa.common.exception.custom.ReviewNotFoundException;
import com.roomexa.hotel.entity.Hotel;
import com.roomexa.hotel.repository.HotelRepository;
import com.roomexa.review.dto.request.CreateReviewRequest;
import com.roomexa.review.dto.response.ReviewResponse;
import com.roomexa.review.entity.Review;
import com.roomexa.review.repository.ReviewRepository;
import com.roomexa.review.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookingRepository bookingRepository;
    private final HotelRepository hotelRepository;

    @Override
    public ReviewResponse createReview(CreateReviewRequest request) {

        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() ->
                        new RuntimeException("Booking not found."));

        if (booking.getBookingStatus() != BookingStatus.CHECKED_OUT) {
            throw new RuntimeException(
                    ReviewMessages.BOOKING_NOT_COMPLETED);
        }

        if (reviewRepository.existsByBookingId(
                booking.getId())) {

            throw new RuntimeException(
                    ReviewMessages.REVIEW_ALREADY_EXISTS);
        }

        Review review = Review.builder()
                .booking(booking)
                .hotel(booking.getRoom().getHotel())
                .user(booking.getUser())
                .rating(request.getRating())
                .review(request.getReview())
                .build();

        review = reviewRepository.save(review);

        updateHotelRating(
                booking.getRoom().getHotel());

        return map(review);
    }

    @Override
    public List<ReviewResponse> getHotelReviews(Long hotelId) {

        return reviewRepository.findByHotelId(hotelId)
                .stream()
                .map(this::map)
                .toList();

    }

    @Override
    public List<ReviewResponse> getUserReviews(Long userId) {

        return reviewRepository.findByUserId(userId)
                .stream()
                .map(this::map)
                .toList();

    }

    @Override
    public void deleteReview(Long reviewId) {

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() ->
                        new ReviewNotFoundException(
                                ReviewMessages.REVIEW_NOT_FOUND));

        Hotel hotel = review.getHotel();

        reviewRepository.delete(review);

        updateHotelRating(hotel);

    }

    private void updateHotelRating(Hotel hotel) {

        List<Review> reviews =
                reviewRepository.findByHotelId(hotel.getId());

        hotel.setTotalReviews(reviews.size());

        double average = reviews.stream()
                .mapToInt(r -> r.getRating().ordinal() + 1)
                .average()
                .orElse(0);

        hotel.setAverageRating(average);

        hotelRepository.save(hotel);

    }

    private ReviewResponse map(Review review) {

        return ReviewResponse.builder()
                .id(review.getId())
                .hotelId(review.getHotel().getId())
                .hotelName(review.getHotel().getName())
                .userId(review.getUser().getId())
                .customerName(
                        review.getUser().getFirstName()
                                + " "
                                + review.getUser().getLastName())
                .rating(review.getRating())
                .review(review.getReview())
                .build();

    }

}