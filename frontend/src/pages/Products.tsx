import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { productsApi } from '../api/products'
import { categoriesApi } from '../api/categories'
import { cartApi } from '../api/cart'
import { useAuth } from '../contexts/AuthContext'

type SortOption = 'price_asc' | 'price_desc' | 'rating_desc' | 'newest'
type RatingFilter = 'all' | '4' | '3' | '2' | '1'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { isAuthenticated } = useAuth()
  const [page, setPage] = useState(0)
  const searchParam = searchParams.get('search') || ''
  const categoryId = searchParams.get('category')
  const [localSearch, setLocalSearch] = useState(searchParam)
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all')
  const [addingToCart, setAddingToCart] = useState<number | null>(null)

  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', page, searchParam, categoryId, sortBy],
    queryFn: () => {
      let sortField = 'id'
      let sortDir = 'DESC'
      
      if (sortBy === 'price_asc') {
        sortField = 'price'
        sortDir = 'ASC'
      } else if (sortBy === 'price_desc') {
        sortField = 'price'
        sortDir = 'DESC'
      } else if (sortBy === 'rating_desc') {
        sortField = 'rating'
        sortDir = 'DESC'
      } else if (sortBy === 'newest') {
        sortField = 'id'
        sortDir = 'DESC'
      }
      
      if (searchParam) {
        return productsApi.search(searchParam, page)
      }
      if (categoryId) {
        return productsApi.getByCategory(Number(categoryId), page)
      }
      return productsApi.getAll(page, 20, sortField, sortDir)
    },
  })

  // Filter products by price range and rating
  const products = useMemo(() => {
    if (!productsData) return productsData
    
    let filtered = [...productsData.content]
    
    // Filter by price range
    if (priceRange.min || priceRange.max) {
      const minPrice = priceRange.min ? parseFloat(priceRange.min) : 0
      const maxPrice = priceRange.max ? parseFloat(priceRange.max) : Infinity
      filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice)
    }
    
    // Filter by rating
    if (ratingFilter !== 'all') {
      const minRating = parseFloat(ratingFilter)
      filtered = filtered.filter(p => p.rating >= minRating)
    }
    
    // Sort locally if needed
    if (sortBy === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating_desc') {
      filtered.sort((a, b) => b.rating - a.rating)
    }
    
    return {
      ...productsData,
      content: filtered,
      totalElements: filtered.length,
      totalPages: Math.ceil(filtered.length / productsData.size),
    }
  }, [productsData, priceRange, ratingFilter, sortBy])

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  })

  const addToCartMutation = useMutation({
    mutationFn: ({ productId }: { productId: number }) => cartApi.addItem(productId, null, 1),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      toast.success('Product added to cart!')
      setAddingToCart(null)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to add product to cart')
      setAddingToCart(null)
    },
  })

  const handleAddToCart = (e: React.MouseEvent, productId: number) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    setAddingToCart(productId)
    addToCartMutation.mutate({ productId })
  }

  // Sync localSearch with searchParams when searchParam changes (e.g., from header search)
  useEffect(() => {
    setLocalSearch(searchParam)
  }, [searchParam])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(0)
    if (localSearch.trim()) {
      setSearchParams({ search: localSearch.trim() })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Products</h1>
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search products..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          {categories && (
            <aside className="lg:col-span-1 space-y-6">
              {/* Categories */}
              <div className="bg-white rounded-xl p-6 shadow-md sticky top-20">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Categories</h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/products"
                      className={`block px-4 py-2 rounded-lg transition-colors ${
                        !categoryId
                          ? 'bg-blue-100 text-blue-600 font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => setPage(0)}
                    >
                      All Products
                    </Link>
                  </li>
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        to={`/products?category=${category.id}`}
                        className={`block px-4 py-2 rounded-lg transition-colors ${
                          categoryId === String(category.id)
                            ? 'bg-blue-100 text-blue-600 font-semibold'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                        onClick={() => setPage(0)}
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Range Filter */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Price Range</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Min Price ($)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Max Price ($)</label>
                    <input
                      type="number"
                      placeholder="No limit"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  {(priceRange.min || priceRange.max) && (
                    <button
                      onClick={() => setPriceRange({ min: '', max: '' })}
                      className="w-full px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      Clear Filter
                    </button>
                  )}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Rating</h3>
                <div className="space-y-2">
                  {(['all', '4', '3', '2', '1'] as RatingFilter[]).map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setRatingFilter(rating)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        ratingFilter === rating
                          ? 'bg-blue-100 text-blue-600 font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {rating === 'all' ? 'All Ratings' : `${rating}+ Stars`}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          )}

          {/* Main Content */}
          <main className="lg:col-span-3">
            {/* Sort Options */}
            <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
              <div className="text-sm text-gray-600">
                {products && `Showing ${products.content.length} product${products.content.length !== 1 ? 's' : ''}`}
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating_desc">Highest Rated</option>
                </select>
              </div>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md animate-pulse">
                    <div className="h-48 bg-gray-200"></div>
                    <div className="p-4">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : products && products.content.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.content.map((product) => (
                    <div
                      key={product.id}
                      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative"
                    >
                      <Link 
                        to={`/products/${product.id}`}
                        onClick={(e) => {
                          // Prevent navigation if clicking on button
                          if ((e.target as HTMLElement).closest('button')) {
                            e.preventDefault()
                          }
                        }}
                      >
                        <div className="relative overflow-hidden bg-gray-100 aspect-square">
                          <img
                            src={product.images[0] || 'https://via.placeholder.com/300'}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = 'https://via.placeholder.com/300'
                            }}
                          />
                          {product.stockQuantity === 0 && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">Out of Stock</span>
                            </div>
                          )}
                        </div>
                      </Link>
                      <div className="p-4">
                        <Link to={`/products/${product.id}`}>
                          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="text-sm text-gray-500">({product.reviewCount})</span>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-2xl font-bold text-blue-600">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(product.price)}
                          </p>
                          {product.stockQuantity > 0 && (
                            <span className="text-xs text-gray-500">In Stock</span>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            handleAddToCart(e, product.id)
                          }}
                          disabled={addingToCart === product.id || product.stockQuantity === 0}
                          className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                        >
                          {addingToCart === product.id ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Adding...
                            </>
                          ) : (
                            <>
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                              Add to Cart
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {products.totalPages > 1 && (
                  <div className="mt-8 flex justify-center items-center gap-4">
                    <button
                      disabled={page === 0}
                      onClick={() => setPage(page - 1)}
                      className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                    >
                      Previous
                    </button>
                    <span className="text-gray-700 font-medium">
                      Page {page + 1} of {products.totalPages}
                    </span>
                    <button
                      disabled={page >= products.totalPages - 1}
                      onClick={() => setPage(page + 1)}
                      className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-xl p-12 text-center">
                <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-600 text-lg">No products found</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Products
