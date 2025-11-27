import { useQuery } from '@tanstack/react-query'
import { ordersApi } from '../api/orders'
import { OrderStatus, PaymentStatus } from '../types'
import './OrderHistory.css'

const OrderHistory = () => {
  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => ordersApi.getMyOrders(0, 20),
  })

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="order-history">
      <h1>Order History</h1>
      {orders && orders.content.length > 0 ? (
        <div className="orders-list">
          {orders.content.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderNumber}</h3>
                  <p className="order-date">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="order-status">
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                  <span className={`payment-status ${order.paymentStatus.toLowerCase()}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.productImage || 'https://via.placeholder.com/80'} alt={item.productName} />
                    <div className="item-details">
                      <h4>{item.productName}</h4>
                      {item.variantName && <p className="variant">{item.variantName}</p>}
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <div className="item-price">${item.subtotal.toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: ${order.totalAmount.toFixed(2)}</strong>
                </div>
                <div className="shipping-info">
                  <p><strong>Shipping to:</strong> {order.shippingName}</p>
                  <p>{order.shippingAddress}</p>
                  <p>{order.shippingPhone}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
        </div>
      )}
    </div>
  )
}

export default OrderHistory

