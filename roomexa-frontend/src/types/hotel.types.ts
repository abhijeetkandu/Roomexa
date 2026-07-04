// hotel.types.ts
export interface HotelResponse {
  id: number;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  phone: string;
  email: string;
  starRating: number;
  checkInTime: string;
  checkOutTime: string;
  latitude: number;
  longitude: number;
  active: boolean;
}

export interface SearchHotelResponse extends HotelResponse {} // based on backend analysis they are similar

export interface Page<T> {
  content: T[];
  pageable: any;
  last: boolean;
  totalPages: number;
  totalElements: number;
  first: boolean;
  size: number;
  number: number;
  sort: any;
  numberOfElements: number;
  empty: boolean;
}
