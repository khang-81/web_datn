import apiClient from './client'
import { Cart } from '../types'

export const cartApi = {
  get: async (): Promise<Cart> => {
    const response = await apiClient.get<Cart>('/cart')
    return response.data
  },
  
  addItem: async (productId: number, variantId: number | null, quantity: number): Promise<Cart> => {
    const params: any = { productId, quantity }
    if (variantId) params.variantId = variantId
    const response = await apiClient.post<Cart>('/cart/items', null, { params })
    return response.data
  },
  
  updateItem: async (cartItemId: number, quantity: number): Promise<Cart> => {
    const response = await apiClient.put<Cart>(`/cart/items/${cartItemId}`, null, {
      params: { quantity },
    })
    return response.data
  },
  
  removeItem: async (cartItemId: number): Promise<Cart> => {
    const response = await apiClient.delete<Cart>(`/cart/items/${cartItemId}`)
    return response.data
  },
}













