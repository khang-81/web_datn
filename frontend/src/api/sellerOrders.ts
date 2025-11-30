import apiClient from './client'
import { Order, OrderStatus } from '../types'

export interface OrdersResponse {
  content: Order[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus
}

export const sellerOrdersApi = {
  getAll: async (page = 0, size = 20): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>('/seller/orders', {
      params: { page, size },
    })
    return response.data
  },
  
  getById: async (id: number): Promise<Order> => {
    const response = await apiClient.get<Order>(`/seller/orders/${id}`)
    return response.data
  },
  
  updateStatus: async (id: number, status: OrderStatus): Promise<Order> => {
    const response = await apiClient.put<Order>(`/seller/orders/${id}/status`, { status })
    return response.data
  },
}

