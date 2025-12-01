import apiClient from './client'
import { Order, PaymentMethod } from '../types'

export interface OrdersResponse {
  content: Order[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface CreateOrderRequest {
  shippingAddress: string
  shippingName: string
  shippingPhone: string
  paymentMethod: PaymentMethod
  shippingFee?: number
}

export const ordersApi = {
  create: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await apiClient.post<Order>('/orders', data)
    return response.data
  },
  
  getMyOrders: async (page = 0, size = 20): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>('/orders', {
      params: { page, size },
    })
    return response.data
  },
  
  getById: async (id: number): Promise<Order> => {
    const response = await apiClient.get<Order>(`/orders/${id}`)
    return response.data
  },
}













