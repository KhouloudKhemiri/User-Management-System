export interface User {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  roles?: string[];
  enabled?: boolean;
  createdAt?: Date;
}

export interface RegisterRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  user: User;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface ErrorResponse {
  error: string;
  message: string;
  timestamp: Date;
  path: string;
}