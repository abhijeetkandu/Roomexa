package com.roomexa.review.dto.request;

import com.roomexa.review.enums.Rating;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateReviewRequest {

    @NotNull
    private Long bookingId;

    @NotNull
    private Rating rating;

    @NotBlank
    private String review;
}
