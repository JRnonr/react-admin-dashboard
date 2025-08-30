import { MappingAlgorithm, theme } from 'antd'
import { uniq } from 'lodash-es'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ConfigState = {
  themeConfig: {
    algorithm: MappingAlgorithm[],
    _algorithm: string[],
    primaryColor: string
  },
  themeOptions: { label: string, value: string }[],
  // 深色模式状态
  isDarkMode: boolean
}

type Actions = {
  setAlgorithm: (v: string) => void
  setCompactAlgorithm: (v: string) => void
  // 深色模式操作
  toggleDarkMode: () => void
  setDarkMode: (isDark: boolean) => void
}

const algorithmMap: Record<string, MappingAlgorithm> = {
  default: theme.defaultAlgorithm,
  dark: theme.darkAlgorithm,
  compact: theme.compactAlgorithm
}

const useConfigStore = create<ConfigState & Actions>()(
  persist(
    (set) => {
      return {
        themeConfig: {
          _algorithm: ['default'],
          algorithm: [algorithmMap['default']],
          primaryColor: '#03dac6'
        },
        themeOptions: [
          { label: 'Light', value: 'default' },
          { label: 'Dark', value: 'dark' },
          { label: 'Compact', value: 'compact' },
        ],
        // 深色模式状态
        isDarkMode: false,
        
        setAlgorithm: (v: string) => {
          set((state) => {
            const includesCompact = state.themeConfig._algorithm.includes('compact')
            const _algorithm = includesCompact ? [v, 'compact'] : [v]

            const newConfig = {
              _algorithm,
              algorithm: _algorithm.map((item) => algorithmMap[item]),
              primaryColor: state.themeConfig.primaryColor
            }

            return {
              themeConfig: newConfig
            }
          })
        },
        setCompactAlgorithm: (v: string) => {
          set((state) => {
            const withoutCompact = state.themeConfig._algorithm.filter((item) => item !== 'compact')
            const _algorithm = uniq(v ? [...withoutCompact, 'compact'] : withoutCompact)

            const newConfig = {
              _algorithm,
              algorithm: _algorithm.map((item) => algorithmMap[item]),
              primaryColor: state.themeConfig.primaryColor
            }

            return {
              themeConfig: newConfig
            }
          })
        },
        // 深色模式操作
        toggleDarkMode: () => {
          set((state) => {
            const newIsDarkMode = !state.isDarkMode
            // 同步更新 html 的 data-theme 属性
            document.documentElement.setAttribute('data-theme', newIsDarkMode ? 'dark' : 'light')
            return { isDarkMode: newIsDarkMode }
          })
        },
        setDarkMode: (isDark: boolean) => {
          set(() => {
            // 同步更新 html 的 data-theme 属性
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
            return { isDarkMode: isDark }
          })
        }
      }
    },
    {
      name: 'config-storage',
      partialize: (state) => ({
        themeConfig: state.themeConfig,
        isDarkMode: state.isDarkMode
      })
    }
  )
)

export default useConfigStore 