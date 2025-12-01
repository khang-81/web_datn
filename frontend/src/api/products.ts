import apiClient from './client'
import { Product } from '../types'

export interface ProductsResponse {
  content: Product[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export const productsApi = {
  getAll: async (page = 0, size = 20, sortBy = 'id', sortDir = 'DESC'): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/products', {
      params: { page, size, sortBy, sortDir },
    })
    return response.data
  },
  
  getById: async (id: number): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`)
    return response.data
  },
  
  search: async (keyword: string, page = 0, size = 20): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/products/search', {
      params: { keyword, page, size },
    })
    return response.data
  },
  
  getByCategory: async (categoryId: number, page = 0, size = 20): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>(`/products/category/${categoryId}`, {
      params: { page, size },
    })
    return response.data
  },
}













