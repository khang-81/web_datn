import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import LoadingScreen from './components/LoadingScreen'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Intro from './pages/Intro'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import OrderHistory from './pages/OrderHistory'
import SellerDashboard from './pages/SellerDashboard'
import SellerProducts from './pages/SellerProducts'
import SellerProductForm from './pages/SellerProductForm'
import SellerOrders from './pages/SellerOrders'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminProducts from './pages/AdminProducts'
import AdminOrders from './pages/AdminOrders'
import AdminCategories from './pages/AdminCategories'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import ErrorPage from './pages/ErrorPage'
import { Role } from './types'

const queryClient = new QueryClient()

function AppRoutes() {
    const { loading } = useAuth()

    return (
        <ErrorBoundary>
            <LoadingScreen isLoading={loading}>
                <BrowserRouter>
                    <Routes>
                        <Route element={<Layout />}>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/intro" element={<Intro />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/products/:id" element={<ProductDetail />} />
                            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                            <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
                            <Route path="/seller" element={<ProtectedRoute requiredRole={Role.SELLER}><SellerDashboard /></ProtectedRoute>} />
                            <Route path="/seller/products" element={<ProtectedRoute requiredRole={Role.SELLER}><SellerProducts /></ProtectedRoute>} />
                            <Route path="/seller/products/new" element={<ProtectedRoute requiredRole={Role.SELLER}><SellerProductForm /></ProtectedRoute>} />
                            <Route path="/seller/products/:id/edit" element={<ProtectedRoute requiredRole={Role.SELLER}><SellerProductForm /></ProtectedRoute>} />
                        <Route path="/seller/orders" element={<ProtectedRoute requiredRole={Role.SELLER}><SellerOrders /></ProtectedRoute>} />
                        <Route path="/admin" element={<ProtectedRoute requiredRole={Role.ADMIN}><AdminDashboard /></ProtectedRoute>} />
                        <Route path="/admin/users" element={<ProtectedRoute requiredRole={Role.ADMIN}><AdminUsers /></ProtectedRoute>} />
                        <Route path="/admin/products" element={<ProtectedRoute requiredRole={Role.ADMIN}><AdminProducts /></ProtectedRoute>} />
                        <Route path="/admin/orders" element={<ProtectedRoute requiredRole={Role.ADMIN}><AdminOrders /></ProtectedRoute>} />
                        <Route path="/admin/categories" element={<ProtectedRoute requiredRole={Role.ADMIN}><AdminCategories /></ProtectedRoute>} />
                        </Route>
                        <Route path="/404" element={<NotFound />} />
                        <Route path="/error" element={<ErrorPage />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </BrowserRouter>
            </LoadingScreen>
        </ErrorBoundary>
    )
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <AppRoutes />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: '#363636',
                            color: '#fff',
                        },
                        success: {
                            duration: 3000,
                            iconTheme: {
                                primary: '#10b981',
                                secondary: '#fff',
                            },
                        },
                        error: {
                            duration: 4000,
                            iconTheme: {
                                primary: '#ef4444',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
            </AuthProvider>
        </QueryClientProvider>
    )
}

export default App

