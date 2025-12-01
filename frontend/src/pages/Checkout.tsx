import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { cartApi } from '../api/cart'
import { ordersApi, CreateOrderRequest } from '../api/orders'
import { PaymentMethod } from '../types'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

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
            toast.error('Cart is empty')
            return
        }

        setLoading(true)
        try {
            await createOrderMutation.mutateAsync({
                ...data,
                shippingFee: 10.0,
            })
        } catch (error) {
            toast.error('Failed to create order. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="max-w-md w-full text-center">
                    <div className="bg-white rounded-2xl p-12 shadow-lg">
                        <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                        <button
                            onClick={() => navigate('/cart')}
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold"
                        >
                            Back to Cart
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const shippingFee = 10.0
    const total = cart.totalAmount + shippingFee

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Checkout Form */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Shipping Information */}
                            <div className="bg-white rounded-xl p-6 shadow-md">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Shipping Information
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="shippingName" className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            id="shippingName"
                                            {...register('shippingName')}
                                            placeholder="Enter full name"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.shippingName ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                        />
                                        {errors.shippingName && (
                                            <p className="mt-1 text-sm text-red-600">{errors.shippingName.message}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="shippingPhone" className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="shippingPhone"
                                            {...register('shippingPhone')}
                                            placeholder="Enter phone number"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.shippingPhone ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                        />
                                        {errors.shippingPhone && (
                                            <p className="mt-1 text-sm text-red-600">{errors.shippingPhone.message}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="shippingAddress" className="block text-sm font-medium text-gray-700 mb-2">
                                            Shipping Address *
                                        </label>
                                        <textarea
                                            id="shippingAddress"
                                            {...register('shippingAddress')}
                                            rows={4}
                                            placeholder="Enter shipping address"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.shippingAddress ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                        />
                                        {errors.shippingAddress && (
                                            <p className="mt-1 text-sm text-red-600">{errors.shippingAddress.message}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-xl p-6 shadow-md">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                    Payment Method
                                </h2>
                                <div className="space-y-3">
                                    {Object.values(PaymentMethod).map((method) => (
                                        <label
                                            key={method}
                                            className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition-colors"
                                        >
                                            <input
                                                type="radio"
                                                value={method}
                                                {...register('paymentMethod')}
                                                className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="ml-3 text-gray-700 font-medium">
                                                {method.replace('_', ' ')}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                                    {cart.items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-sm py-2 border-b border-gray-200">
                                            <span className="text-gray-700">
                                                {item.productName} × {item.quantity}
                                            </span>
                                            <span className="text-gray-900 font-semibold">${item.subtotal.toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-gray-700">
                                        <span>Subtotal:</span>
                                        <span className="font-semibold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(cart.totalAmount)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-700">
                                        <span>Shipping:</span>
                                        <span className="font-semibold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(shippingFee)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-3 flex justify-between text-lg">
                                        <span className="font-bold text-gray-900">Total:</span>
                                        <span className="font-bold text-blue-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(total)}</span>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading || createOrderMutation.isPending}
                                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {loading || createOrderMutation.isPending ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Processing...
                                        </span>
                                    ) : (
                                        'Place Order'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Checkout
