import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { cartApi } from '../api/cart'
import './Cart.css'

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
    },
  })

  const removeItemMutation = useMutation({
    mutationFn: (cartItemId: number) => cartApi.removeItem(cartItemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })

  if (isLoading) return <div>Loading...</div>

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Browse Products
        </button>
      </div>
    )
  }

  return (
    <div className="cart">
      <h1>Shopping Cart</h1>
      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.productImage || 'https://via.placeholder.com/100'} alt={item.productName} />
              <div className="item-info">
                <h3>{item.productName}</h3>
                {item.variantName && <p className="variant">{item.variantName}</p>}
                <p className="price">${item.price.toFixed(2)}</p>
              </div>
              <div className="item-quantity">
                <button
                  onClick={() => updateItemMutation.mutate({ cartItemId: item.id, quantity: item.quantity - 1 })}
                  disabled={updateItemMutation.isPending}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateItemMutation.mutate({ cartItemId: item.id, quantity: item.quantity + 1 })}
                  disabled={updateItemMutation.isPending}
                >
                  +
                </button>
              </div>
              <div className="item-subtotal">${item.subtotal.toFixed(2)}</div>
              <button
                className="remove-btn"
                onClick={() => removeItemMutation.mutate(item.id)}
                disabled={removeItemMutation.isPending}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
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
            className="btn-primary checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart

