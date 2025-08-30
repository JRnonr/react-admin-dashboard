import React from 'react'
import useResponsive from '../../hooks/useResponsive'
import DesktopLayout from './DesktopLayout'
import MobileLayout from './MobileLayout'

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobile } = useResponsive()

  if (isMobile) {
    return (
      <MobileLayout>{children}</MobileLayout>
    )
  }

  return (
    <DesktopLayout>{children}</DesktopLayout>
  )
}

export default MainLayout
