import axiosInstance from './axiosInstance';
import type { RoomResponse, RoomSearchResponse } from '../types/room.types';

export const getAllRooms = async (): Promise<RoomResponse[]> => {
  const response = await axiosInstance.get<RoomResponse[]>('/api/rooms');
  return response.data;
};

export const getRoomById = async (id: number): Promise<RoomResponse> => {
  const response = await axiosInstance.get<RoomResponse>(`/api/rooms/${id}`);
  return response.data;
};

export const getAvailableRooms = async (): Promise<RoomSearchResponse[]> => {
  const response = await axiosInstance.get<RoomSearchResponse[]>('/api/rooms/available');
  return response.data;
};

export const getHotelRooms = async (hotelId: number): Promise<RoomSearchResponse[]> => {
  const response = await axiosInstance.get<RoomSearchResponse[]>(`/api/rooms/hotel/${hotelId}`);
  return response.data;
};
