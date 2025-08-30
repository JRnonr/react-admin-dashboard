import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { StorageManager, STORAGE_KEYS } from '../utils/storage'

export interface User {
  id: string
  username: string
  realName: string
  email: string
  phone: string
  avatar: string
  role: 'admin' | 'manager' | 'employee'
  department: string
  position: string
  employeeId: string
  joinDate: string
  status: 'active' | 'inactive'
  lastLogin: string
  permissions: string[]
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  token: string | null
}

interface AuthActions {
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      token: null,

      login: (user, token) => set({
        isAuthenticated: true,
        user,
        token
      }),

      logout: () => {
        // 清理本地 token 存储
        try {
          StorageManager.remove(STORAGE_KEYS.AUTH_TOKEN)
          StorageManager.remove(STORAGE_KEYS.AUTH_REFRESH_TOKEN)
        } catch {
          // noop
        }
        set({
          isAuthenticated: false,
          user: null,
          token: null
        })
      },

      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null
      }))
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token
      })
    }
  )
)

export default useAuthStore 