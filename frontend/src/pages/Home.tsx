import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { productsApi } from '../api/products'
import { categoriesApi } from '../api/categories'
import './Home.css'

const Home = () => {
  const { data: products } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => productsApi.getAll(0, 8),
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  })

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to Marketplace</h1>
        <p>Discover amazing products at great prices</p>
        <Link to="/products" className="btn-primary">
          Shop Now
        </Link>
      </section>

      {categories && categories.length > 0 && (
        <section className="categories">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="category-card"
              >
                <h3>{category.name}</h3>
                {category.description && <p>{category.description}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="featured-products">
        <h2>Featured Products</h2>
        {products && (
          <div className="product-grid">
            {products.content.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="product-card"
              >
                <img
                  src={product.images[0] || 'https://via.placeholder.com/300'}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <div className="product-rating">
                    <span>★</span> {product.rating.toFixed(1)} ({product.reviewCount})
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center">
          <Link to="/products" className="btn-secondary">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

