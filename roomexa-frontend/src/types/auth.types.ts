// auth.types.ts
export interface AuthResponse {
  token: string;
  message: string;
  role: string;
}

export interface LoginRequest {
  email?: string;
  password?: string;
}

export interface RegisterRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  phone?: string;
}
