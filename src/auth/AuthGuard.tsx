import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore from '../store/auth'

interface AuthGuardProps {
  children: React.ReactNode
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()

  // 如果用户未认证，重定向到登录页
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // 如果用户已认证且访问根路径，重定向到仪表板
  if (location.pathname === '/') {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

export default AuthGuard 