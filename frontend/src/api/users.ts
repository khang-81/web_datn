import apiClient from './client'
import { User } from '../types'

export interface UpdateProfileRequest {
  fullName?: string
  email?: string
  phone?: string
  address?: string
}

export const usersApi = {
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>('/users/profile')
    return response.data
  },
  
  updateProfile: async (data: UpdateProfileRequest): Promise<User> => {
    const response = await apiClient.put<User>('/users/profile', data)
    return response.data
  },
}





