import axiosInstance from './axiosInstance';
import type { HotelResponse, SearchHotelResponse, Page } from '../types/hotel.types';

export const getAllHotels = async (): Promise<HotelResponse[]> => {
  const response = await axiosInstance.get<HotelResponse[]>('/api/hotels');
  return response.data;
};

export const getHotelById = async (id: number): Promise<HotelResponse> => {
  const response = await axiosInstance.get<HotelResponse>(`/api/hotels/${id}`);
  return response.data;
};

export const searchHotelsByCity = async (city: string, page = 0, size = 10): Promise<Page<SearchHotelResponse>> => {
  const response = await axiosInstance.get<Page<SearchHotelResponse>>('/api/hotels/search/city', {
    params: { city, page, size }
  });
  return response.data;
};

export const searchHotelsByName = async (name: string, page = 0, size = 10): Promise<Page<SearchHotelResponse>> => {
  const response = await axiosInstance.get<Page<SearchHotelResponse>>('/api/hotels/search/name', {
    params: { name, page, size }
  });
  return response.data;
};
