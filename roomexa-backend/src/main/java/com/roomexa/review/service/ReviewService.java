package com.roomexa.review.service;

import com.roomexa.review.dto.request.CreateReviewRequest;
import com.roomexa.review.dto.response.ReviewResponse;

import java.util.List;

public interface ReviewService {

    ReviewResponse createReview(CreateReviewRequest request);

    List<ReviewResponse> getHotelReviews(Long hotelId);

    List<ReviewResponse> getUserReviews(Long userId);

    void deleteReview(Long reviewId);

}