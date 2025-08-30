import { create } from 'zustand'

interface OfflineState {
  isOnline: boolean
  pendingActions: Array<{
    id: string
    action: string
    data: unknown
    timestamp: number
  }>
  setIsOnline: (online: boolean) => void
  addPendingAction: (action: string, data: unknown) => void
  removePendingAction: (id: string) => void
  clearPendingActions: () => void
  syncPendingActions: () => Promise<void>
}

const useOfflineStore = create<OfflineState>((set, get) => ({
  isOnline: navigator.onLine,
  pendingActions: [],

  setIsOnline: (online) => set({ isOnline: online }),

  addPendingAction: (action, data) => {
    const id = Date.now().toString()
    const pendingAction = {
      id,
      action,
      data,
      timestamp: Date.now()
    }
    set((state) => ({
      pendingActions: [...state.pendingActions, pendingAction]
    }))
    
    // 保存到本地存储
    localStorage.setItem('pendingActions', JSON.stringify(get().pendingActions))
  },

  removePendingAction: (id) => {
    set((state) => ({
      pendingActions: state.pendingActions.filter(action => action.id !== id)
    }))
    
    // 更新本地存储
    localStorage.setItem('pendingActions', JSON.stringify(get().pendingActions))
  },

  clearPendingActions: () => {
    set({ pendingActions: [] })
    localStorage.removeItem('pendingActions')
  },

  syncPendingActions: async () => {
    const { pendingActions, removePendingAction } = get()
    
    for (const action of pendingActions) {
      try {
        // 这里应该调用实际的 API
        console.log('Syncing action:', action)
        
        // 模拟 API 调用
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        removePendingAction(action.id)
      } catch (error) {
        console.error('Failed to sync action:', action, error)
      }
    }
  }
}))

export default useOfflineStore