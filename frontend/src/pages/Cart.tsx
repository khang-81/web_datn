import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { cartApi } from '../api/cart'

const Cart = () => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const { data: cart, isLoading } = useQuery({
        queryKey: ['cart'],
        queryFn: () => cartApi.get(),
    })

    const updateItemMutation = useMutation({
        mutationFn: ({ cartItemId, quantity }: { cartItemId: number; quantity: number }) =>
            cartApi.updateItem(cartItemId, quantity),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            toast.success('Cart updated!')
        },
        onError: () => {
            toast.error('Failed to update cart item')
        },
    })

    const removeItemMutation = useMutation({
        mutationFn: (cartItemId: number) => cartApi.removeItem(cartItemId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            toast.success('Item removed from cart!')
        },
        onError: () => {
            toast.error('Failed to remove item')
        },
    })

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading cart...</p>
                </div>
            </div>
        )
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="max-w-md w-full text-center">
                    <div className="bg-white rounded-2xl p-12 shadow-lg">
                        <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                        <p className="text-gray-600 mb-8">Add some products to get started!</p>
                        <button
                            onClick={() => navigate('/products')}
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold"
                        >
                            Browse Products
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
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.items.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                            >
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to={`/products/${item.productId}`} className="flex-shrink-0">
                                        <img
                                            src={item.productImage || 'https://via.placeholder.com/100'}
                                            alt={item.productName}
                                            className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg hover:opacity-80 transition-opacity"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement
                                                target.src = 'https://via.placeholder.com/100'
                                            }}
                                        />
                                    </Link>
                                    <div className="flex-1 min-w-0">
                                        <Link to={`/products/${item.productId}`}>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-1 hover:text-blue-600 transition-colors">
                                                {item.productName}
                                            </h3>
                                        </Link>
                                        {item.variantName && (
                                            <p className="text-sm text-gray-600 mb-2">{item.variantName}</p>
                                        )}
                                        <p className="text-xl font-bold text-blue-600 mb-4">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(item.price)}</p>
                                        
                                        <div className="flex items-center justify-between flex-wrap gap-4">
                                            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                                <button
                                                    onClick={() => updateItemMutation.mutate({ cartItemId: item.id, quantity: item.quantity - 1 })}
                                                    disabled={updateItemMutation.isPending || item.quantity <= 1}
                                                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                                                >
                                                    −
                                                </button>
                                                <span className="px-4 py-2 font-semibold text-gray-800 min-w-[60px] text-center bg-white">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateItemMutation.mutate({ cartItemId: item.id, quantity: item.quantity + 1 })}
                                                    disabled={updateItemMutation.isPending}
                                                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-right">
                                                    <p className="text-xs text-gray-500">Subtotal</p>
                                                    <p className="text-lg font-bold text-gray-900">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(item.subtotal)}</p>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to remove this item?')) {
                                                            removeItemMutation.mutate(item.id)
                                                        }
                                                    }}
                                                    disabled={removeItemMutation.isPending}
                                                    className="w-10 h-10 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    aria-label="Remove item"
                                                    title="Remove item"
                                                >
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-700">
                                    <span>Subtotal:</span>
                                    <span className="font-semibold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(cart.totalAmount)}</span>
                                </div>
                                <div className="flex justify-between text-gray-700">
                                    <span>Shipping:</span>
                                    <span className="font-semibold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(shippingFee)}</span>
                                </div>
                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg">
                                    <span className="font-bold text-gray-900">Total:</span>
                                    <span className="font-bold text-blue-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(total)}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
