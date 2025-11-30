import apiClient from './client'
import { User, Order, Category, Role } from '../types'
import { ProductsResponse } from './products'

export interface UsersResponse {
  content: User[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface OrdersResponse {
  content: Order[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface UpdateUserRoleRequest {
  role: Role
}

export interface ToggleProductStatusRequest {
  active: boolean
}

export interface CreateCategoryRequest {
  name: string
  description?: string
  imageUrl?: string
  parentId?: number
}

export interface UpdateCategoryRequest {
  name?: string
  description?: string
  imageUrl?: string
}

export const adminApi = {
  // Users
  getAllUsers: async (page = 0, size = 20): Promise<UsersResponse> => {
    const response = await apiClient.get<UsersResponse>('/admin/users', {
      params: { page, size },
    })
    return response.data
  },
  
  getUserById: async (id: number): Promise<User> => {
    const response = await apiClient.get<User>(`/admin/users/${id}`)
    return response.data
  },
  
  updateUserRole: async (id: number, role: Role): Promise<User> => {
    const response = await apiClient.put<User>(`/admin/users/${id}/role`, { role })
    return response.data
  },
  
  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/admin/users/${id}`)
  },
  
  // Products
  getAllProducts: async (page = 0, size = 20): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/admin/products', {
      params: { page, size },
    })
    return response.data
  },
  
  toggleProductStatus: async (id: number, active: boolean): Promise<void> => {
    await apiClient.put(`/admin/products/${id}/status`, { active })
  },
  
  // Orders
  getAllOrders: async (page = 0, size = 20): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>('/admin/orders', {
      params: { page, size },
    })
    return response.data
  },
  
  // Categories
  createCategory: async (data: CreateCategoryRequest): Promise<Category> => {
    const response = await apiClient.post<Category>('/admin/categories', data)
    return response.data
  },
  
  updateCategory: async (id: number, data: UpdateCategoryRequest): Promise<Category> => {
    const response = await apiClient.put<Category>(`/admin/categories/${id}`, data)
    return response.data
  },
  
  deleteCategory: async (id: number): Promise<void> => {
    await apiClient.delete(`/admin/categories/${id}`)
  },
}

