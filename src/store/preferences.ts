import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PreferencesState {
  theme: 'light' | 'dark' | 'auto'
  language: 'zh-CN' | 'en-US'
  compactMode: boolean
  showBreadcrumb: boolean
  showFooter: boolean
  sidebarCollapsed: boolean
}

interface PreferencesActions {
  setTheme: (theme: 'light' | 'dark' | 'auto') => void
  setLanguage: (language: 'zh-CN' | 'en-US') => void
  setCompactMode: (compact: boolean) => void
  setShowBreadcrumb: (show: boolean) => void
  setShowFooter: (show: boolean) => void
  setSidebarCollapsed: (collapsed: boolean) => void
  resetPreferences: () => void
}

const usePreferencesStore = create<PreferencesState & PreferencesActions>()(
  persist(
    (set) => ({
      // 初始状态
      theme: 'light',
      language: 'zh-CN',
      compactMode: false,
      showBreadcrumb: true,
      showFooter: true,
      sidebarCollapsed: false,

      // 操作方法
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setCompactMode: (compactMode) => set({ compactMode }),
      setShowBreadcrumb: (showBreadcrumb) => set({ showBreadcrumb }),
      setShowFooter: (showFooter) => set({ showFooter }),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      resetPreferences: () => set({
        theme: 'light',
        language: 'zh-CN',
        compactMode: false,
        showBreadcrumb: true,
        showFooter: true,
        sidebarCollapsed: false
      })
    }),
    {
      name: 'preferences-storage',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        compactMode: state.compactMode,
        showBreadcrumb: state.showBreadcrumb,
        showFooter: state.showFooter,
        sidebarCollapsed: state.sidebarCollapsed
      })
    }
  )
)

export default usePreferencesStore 