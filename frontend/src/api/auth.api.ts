import apiClient from './client';
import type { ApiResponse, AuthResponse, LoginInput, RegisterInput } from '../types';

export const authApi = {
  login: async (data: LoginInput): Promise<ApiResponse<AuthResponse>> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data;
  },

  register: async (data: RegisterInput): Promise<ApiResponse<AuthResponse>> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data;
  },

  getMe: async (): Promise<ApiResponse<AuthResponse['user']>> => {
    const res = await apiClient.get<ApiResponse<AuthResponse['user']>>('/auth/me');
    return res.data;
  },
};
