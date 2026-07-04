import axiosInstance from './axiosInstance';
import type { HotelImageResponse } from '../types/hotelImage.types';
import type { RoomImageResponse } from '../types/room.types';

export const getHotelImages = async (hotelId: number): Promise<HotelImageResponse[]> => {
  const response = await axiosInstance.get<HotelImageResponse[]>(`/api/hotel-images/${hotelId}`);
  return response.data;
};

export const getRoomImages = async (roomId: number): Promise<RoomImageResponse[]> => {
  const response = await axiosInstance.get<RoomImageResponse[]>(`/api/room-images/${roomId}`);
  return response.data;
};
