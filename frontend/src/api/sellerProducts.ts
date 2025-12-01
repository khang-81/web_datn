import apiClient from './client'
import { Product } from '../types'
import { ProductsResponse } from './products'

export interface CreateProductRequest {
  name: string
  description?: string
  price: number
  stockQuantity: number
  sku?: string
  categoryId: number
  images?: string[]
  variants?: ProductVariantRequest[]
}

export interface UpdateProductRequest {
  name: string
  description?: string
  price?: number
  stockQuantity?: number
  sku?: string
  categoryId?: number
  active?: boolean
  images?: string[]
  variants?: ProductVariantRequest[]
}

export interface ProductVariantRequest {
  id?: number
  name: string
  value: string
  price: number
  stockQuantity: number
  sku?: string
}

export const sellerProductsApi = {
  getAll: async (page = 0, size = 20): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/seller/products', {
      params: { page, size },
    })
    return response.data
  },
  
  getById: async (id: number): Promise<Product> => {
    const response = await apiClient.get<Product>(`/seller/products/${id}`)
    return response.data
  },
  
  create: async (data: CreateProductRequest): Promise<Product> => {
    const response = await apiClient.post<Product>('/seller/products', data)
    return response.data
  },
  
  update: async (id: number, data: UpdateProductRequest): Promise<Product> => {
    const response = await apiClient.put<Product>(`/seller/products/${id}`, data)
    return response.data
  },
  
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/seller/products/${id}`)
  },
}





