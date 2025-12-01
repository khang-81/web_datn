import apiClient from './client'
import { Review, CreateReviewRequest } from '../types'

export const reviewsApi = {
  getByProduct: async (productId: number): Promise<Review[]> => {
    const response = await apiClient.get<Review[]>(`/reviews/product/${productId}`)
    return response.data
  },
  
  create: async (data: CreateReviewRequest): Promise<Review> => {
    const response = await apiClient.post<Review>('/reviews', data)
    return response.data
  },
}





