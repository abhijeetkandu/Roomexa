import axiosInstance from './axiosInstance';
import type { BookingResponse, CreateBookingRequest } from '../types/booking.types';

export const createBooking = async (request: CreateBookingRequest): Promise<BookingResponse> => {
  const response = await axiosInstance.post<BookingResponse>('/api/bookings', request);
  return response.data;
};

export const getBookingById = async (id: number): Promise<BookingResponse> => {
  const response = await axiosInstance.get<BookingResponse>(`/api/bookings/${id}`);
  return response.data;
};

export const getBookingsByUser = async (userId: number): Promise<BookingResponse[]> => {
  const response = await axiosInstance.get<BookingResponse[]>(`/api/bookings/user/${userId}`);
  return response.data;
};
