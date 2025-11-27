import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { cartApi } from '../api/cart'
import './Layout.css'

const Layout = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const { data: cart } = useQuery({
    queryKey: ['cart'],
    queryFn: () => cartApi.get(),
    enabled: isAuthenticated,
  })

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <h1>Marketplace</h1>
          </Link>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            {isAuthenticated && (
              <>
                <Link to="/cart">
                  Cart {cart && cart.totalItems > 0 && `(${cart.totalItems})`}
                </Link>
                <Link to="/orders">Orders</Link>
                <Link to="/profile">Profile</Link>
                {user?.role === 'SELLER' && <Link to="/seller">Seller</Link>}
                {user?.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 E-Commerce Marketplace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout

