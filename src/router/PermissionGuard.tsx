import React from 'react'
import { Navigate } from 'react-router-dom'
import { AppRouteObject } from './types'
import { usePermission } from '../permissions/usePermission'

interface PermissionGuardProps {
  route: AppRouteObject
  children: React.ReactNode
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({ route, children }) => {
  const { hasPermission, hasRole } = usePermission()

  const neededPermissions = route.meta?.permissions ?? []
  const neededRoles = route.meta?.roles ?? []

  if (neededPermissions.length && !neededPermissions.some((p) => hasPermission(p))) {
    return <Navigate to="/dashboard" replace />
  }

  if (neededRoles.length && !neededRoles.some((r) => hasRole(r))) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

export default PermissionGuard 