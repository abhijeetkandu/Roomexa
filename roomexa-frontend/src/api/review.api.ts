import axiosInstance from './axiosInstance';
import type { ReviewResponse, CreateReviewRequest } from '../types/review.types';

export const getUserReviews = async (userId: number): Promise<ReviewResponse[]> => {
  const response = await axiosInstance.get<ReviewResponse[]>(`/api/reviews/user/${userId}`);
  return response.data;
};

export const createReview = async (request: CreateReviewRequest): Promise<ReviewResponse> => {
  const response = await axiosInstance.post<ReviewResponse>('/api/reviews', request);
  return response.data;
};
