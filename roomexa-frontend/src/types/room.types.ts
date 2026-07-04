// room.types.ts
export type RoomType = 'SINGLE' | 'DOUBLE' | 'SUITE' | 'FAMILY' | 'DELUXE';
export type RoomStatus = 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE';

export interface RoomResponse {
  id: number;
  roomNumber: string;
  roomType: RoomType;
  roomStatus: RoomStatus;
  pricePerNight: number;
  capacity: number;
  floor: number;
  description: string;
  active: boolean;
  hotelId: number;
  hotelName: string;
}

export interface RoomSearchResponse {
  id: number;
  roomNumber: string;
  roomType: RoomType;
  roomStatus: RoomStatus;
  pricePerNight: number;
  capacity: number;
  floor: number;
  hotelId: number;
  hotelName: string;
}

export interface RoomImageResponse {
  id: number;
  fileName: string;
  imageUrl: string;
  thumbnail: boolean;
}
