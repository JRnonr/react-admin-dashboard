import useAuthStore from '../store/auth'

export const usePermission = () => {
  const { user } = useAuthStore()

  const hasPermission = (permission: string | string[]): boolean => {
    if (!user || !user.permissions) return false
    
    const permissions = Array.isArray(permission) ? permission : [permission]
    return permissions.some(p => user.permissions.includes(p))
  }

  const hasRole = (role: string | string[]): boolean => {
    if (!user) return false
    
    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(user.role)
  }

  const isAdmin = (): boolean => hasRole('admin')
  const isManager = (): boolean => hasRole('manager')
  const isEmployee = (): boolean => hasRole('employee')

  return {
    hasPermission,
    hasRole,
    isAdmin,
    isManager,
    isEmployee,
    user
  }
} 