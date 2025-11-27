import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { productsApi } from '../api/products'
import { categoriesApi } from '../api/categories'
import './Products.css'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const categoryId = searchParams.get('category')

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', page, search, categoryId],
    queryFn: () => {
      if (search) {
        return productsApi.search(search, page)
      }
      if (categoryId) {
        return productsApi.getByCategory(Number(categoryId), page)
      }
      return productsApi.getAll(page, 20)
    },
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(0)
    if (search) {
      setSearchParams({ search })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Products</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="products-layout">
        {categories && (
          <aside className="sidebar">
            <h3>Categories</h3>
            <ul>
              <li>
                <Link
                  to="/products"
                  className={!categoryId ? 'active' : ''}
                  onClick={() => setPage(0)}
                >
                  All
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${category.id}`}
                    className={categoryId === String(category.id) ? 'active' : ''}
                    onClick={() => setPage(0)}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <main className="products-content">
          {isLoading ? (
            <div>Loading...</div>
          ) : products && products.content.length > 0 ? (
            <>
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

              {products.totalPages > 1 && (
                <div className="pagination">
                  <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span>
                    Page {page + 1} of {products.totalPages}
                  </span>
                  <button
                    disabled={page >= products.totalPages - 1}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div>No products found</div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Products

