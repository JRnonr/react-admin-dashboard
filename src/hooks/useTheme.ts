import { useEffect } from 'react'
import useConfigStore from '../store/config'
import { useShallow } from 'zustand/react/shallow'

const useTheme = () => {
  const { isDarkMode, toggleDarkMode, setDarkMode } = useConfigStore(
    useShallow((state) => ({
      isDarkMode: state.isDarkMode,
      toggleDarkMode: state.toggleDarkMode,
      setDarkMode: state.setDarkMode
    }))
  )

  // 初始化主题
  useEffect(() => {
    // 从 localStorage 恢复主题设置
    const savedTheme = localStorage.getItem('config-storage')
    if (savedTheme) {
      try {
        const config = JSON.parse(savedTheme)
        if (config.state?.isDarkMode !== undefined) {
          // 同步更新 html 的 data-theme 属性
          document.documentElement.setAttribute(
            'data-theme', 
            config.state.isDarkMode ? 'dark' : 'light'
          )
        } else {
          // 默认设置为浅色主题
          document.documentElement.setAttribute('data-theme', 'light')
        }
      } catch (error) {
        console.warn('Failed to parse saved theme config:', error)
        // 默认设置为浅色主题
        document.documentElement.setAttribute('data-theme', 'light')
      }
    } else {
      // 默认设置为浅色主题
      document.documentElement.setAttribute('data-theme', 'light')
    }
  }, [])

  // 切换主题
  const toggleTheme = () => {
    toggleDarkMode()
  }

  // 设置特定主题
  const setTheme = (isDark: boolean) => {
    setDarkMode(isDark)
  }

  return {
    isDarkMode,
    toggleTheme,
    setTheme
  }
}

export default useTheme 