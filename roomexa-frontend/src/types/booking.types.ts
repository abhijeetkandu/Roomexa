export type BookingStatus = 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';

export interface BookingResponse {
  id: number;
  userId: number;
  customerName: string;
  roomId: number;
  roomNumber: string;
  hotelId: number;
  hotelName: string;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
  totalAmount: number;
  bookingStatus: BookingStatus;
}

export interface CreateBookingRequest {
  roomId: number;
  userId: number;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
}
