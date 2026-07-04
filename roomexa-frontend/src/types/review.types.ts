export interface ReviewResponse {
  id: number;
  hotelId: number;
  hotelName: string;
  userId: number;
  customerName: string;
  rating: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE';
  review: string;
}

export interface CreateReviewRequest {
  bookingId: number;
  rating: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE';
  review: string;
}
