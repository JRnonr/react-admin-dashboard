import { useState, useEffect } from 'react'

interface ResponsiveState {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  screenWidth: number
}

const useResponsive = (): ResponsiveState => {
  const [responsiveState, setResponsiveState] = useState<ResponsiveState>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    screenWidth: window.innerWidth
  })

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setResponsiveState({
        isMobile: width < 1024, // 调整为1024px，更早触发移动端布局
        isTablet: width >= 1024 && width < 1200,
        isDesktop: width >= 1200,
        screenWidth: width
      })
    }

    // 初始化
    handleResize()

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return responsiveState
}

export default useResponsive 