import axiosInstance from './axiosInstance';
import type { PaymentResponse, CreatePaymentRequest } from '../types/payment.types';

export const createPayment = async (request: CreatePaymentRequest): Promise<PaymentResponse> => {
  const response = await axiosInstance.post<PaymentResponse>('/api/payments', request);
  return response.data;
};

export const getPaymentByBooking = async (bookingId: number): Promise<PaymentResponse> => {
  const response = await axiosInstance.get<PaymentResponse>(`/api/payments/booking/${bookingId}`);
  return response.data;
};
