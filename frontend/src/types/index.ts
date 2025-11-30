export enum Role {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED'
}

export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  PAYPAL = 'PAYPAL',
  BANK_TRANSFER = 'BANK_TRANSFER',
  COD = 'COD'
}

export interface User {
  id: number
  username: string
  email: string
  fullName: string
  phone?: string
  address?: string
  role: Role
}

export interface AuthResponse {
  token: string
  type: string
  id: number
  username: string
  email: string
  role: Role
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stockQuantity: number
  sku?: string
  categoryId: number
  categoryName: string
  sellerId: number
  sellerName: string
  rating: number
  reviewCount: number
  active: boolean
  images: string[]
  variants?: ProductVariant[]
  createdAt: string
}

export interface ProductVariant {
  id: number
  name: string
  value: string
  price: number
  stockQuantity: number
  sku?: string
}

export interface Category {
  id: number
  name: string
  description?: string
  imageUrl?: string
  parentId?: number
}

export interface CartItem {
  id: number
  productId: number
  productName: string
  productImage: string
  variantId?: number
  variantName?: string
  quantity: number
  price: number
  subtotal: number
}

export interface Cart {
  id: number
  items: CartItem[]
  totalAmount: number
  totalItems: number
}

export interface OrderItem {
  id: number
  productId: number
  productName: string
  productImage: string
  variantId?: number
  variantName?: string
  quantity: number
  price: number
  subtotal: number
}

export interface Order {
  id: number
  orderNumber: string
  totalAmount: number
  shippingFee: number
  shippingAddress: string
  shippingName: string
  shippingPhone: string
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: number
  productId: number
  userId: number
  username: string
  rating: number
  comment?: string
  createdAt: string
  updatedAt?: string
}

export interface CreateReviewRequest {
  productId: number
  rating: number
  comment?: string
}









