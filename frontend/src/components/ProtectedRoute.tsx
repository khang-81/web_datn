import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Role } from '../types'

interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: Role
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user?.role !== requiredRole && user?.role !== Role.ADMIN) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute













