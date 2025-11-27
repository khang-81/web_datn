import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { cartApi } from '../api/cart'
import { ordersApi, CreateOrderRequest } from '../api/orders'
import { PaymentMethod } from '../types'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import './Checkout.css'

const checkoutSchema = z.object({
  shippingName: z.string().min(1, 'Name is required'),
  shippingPhone: z.string().min(1, 'Phone is required'),
  shippingAddress: z.string().min(1, 'Address is required'),
  paymentMethod: z.nativeEnum(PaymentMethod),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

const Checkout = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)

  const { data: cart } = useQuery({
    queryKey: ['cart'],
    queryFn: () => cartApi.get(),
  })

  const createOrderMutation = useMutation({
    mutationFn: (data: CreateOrderRequest) => ordersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      navigate('/orders')
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: PaymentMethod.COD,
    },
  })

  const onSubmit = async (data: CheckoutFormData) => {
    if (!cart || cart.items.length === 0) {
      alert('Cart is empty')
      return
    }

    setLoading(true)
    try {
      await createOrderMutation.mutateAsync({
        ...data,
        shippingFee: 10.0,
      })
    } catch (error) {
      alert('Failed to create order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/cart')} className="btn-primary">
          Back to Cart
        </button>
      </div>
    )
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
        <div className="checkout-content">
          <div className="checkout-form-section">
            <h2>Shipping Information</h2>
            <div className="form-group">
              <label>Full Name</label>
              <input {...register('shippingName')} placeholder="Enter full name" />
              {errors.shippingName && <span className="error">{errors.shippingName.message}</span>}
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input {...register('shippingPhone')} placeholder="Enter phone number" />
              {errors.shippingPhone && <span className="error">{errors.shippingPhone.message}</span>}
            </div>
            <div className="form-group">
              <label>Shipping Address</label>
              <textarea {...register('shippingAddress')} rows={4} placeholder="Enter shipping address" />
              {errors.shippingAddress && <span className="error">{errors.shippingAddress.message}</span>}
            </div>

            <h2>Payment Method</h2>
            <div className="payment-methods">
              {Object.values(PaymentMethod).map((method) => (
                <label key={method} className="payment-method">
                  <input
                    type="radio"
                    value={method}
                    {...register('paymentMethod')}
                  />
                  <span>{method.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>
            {cart.items.map((item) => (
              <div key={item.id} className="summary-item">
                <span>{item.productName} × {item.quantity}</span>
                <span>${item.subtotal.toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${cart.totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>$10.00</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${(cart.totalAmount + 10).toFixed(2)}</span>
            </div>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading || createOrderMutation.isPending}
            >
              {loading || createOrderMutation.isPending ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Checkout

