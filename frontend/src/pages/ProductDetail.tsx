import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { productsApi } from '../api/products'
import { cartApi } from '../api/cart'
import { useAuth } from '../contexts/AuthContext'
import { useState } from 'react'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<number | null>(null)
  const queryClient = useQueryClient()

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(Number(id)),
    enabled: !!id,
  })

  const addToCartMutation = useMutation({
    mutationFn: () => cartApi.addItem(Number(id), selectedVariant, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      alert('Product added to cart!')
    },
  })

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    addToCartMutation.mutate()
  }

  if (isLoading) return <div>Loading...</div>
  if (!product) return <div>Product not found</div>

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        <div className="product-images">
          {product.images.length > 0 ? (
            <img src={product.images[0]} alt={product.name} />
          ) : (
            <img src="https://via.placeholder.com/500" alt={product.name} />
          )}
        </div>
        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="product-rating">
            <span>★</span> {product.rating.toFixed(1)} ({product.reviewCount} reviews)
          </div>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="product-description">{product.description}</p>
          
          {product.variants && product.variants.length > 0 && (
            <div className="variants">
              <label>Variants:</label>
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  className={`variant-btn ${selectedVariant === variant.id ? 'active' : ''}`}
                  onClick={() => setSelectedVariant(variant.id)}
                >
                  {variant.name}: {variant.value} - ${variant.price.toFixed(2)}
                </button>
              ))}
            </div>
          )}

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div className="product-actions">
            <button
              className="btn-primary"
              onClick={handleAddToCart}
              disabled={addToCartMutation.isPending || product.stockQuantity === 0}
            >
              {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>

          <div className="product-meta">
            <p><strong>Stock:</strong> {product.stockQuantity} available</p>
            <p><strong>Seller:</strong> {product.sellerName}</p>
            <p><strong>Category:</strong> {product.categoryName}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

