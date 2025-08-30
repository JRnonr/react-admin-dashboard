import React, { useState, useMemo } from 'react'
import { Layout, Menu, Button, Drawer } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { usePermission } from '../../permissions/usePermission'
import useResponsive from '../../hooks/useResponsive'
import usePreferencesStore from '../../store/preferences'
import { shallow } from 'zustand/shallow'
import { appRoutes } from '../../router/appRoutes'
import { AppRouteObject } from '../../router/types'

const { Sider } = Layout

const Sidebar: React.FC = () => {
  const { hasPermission, user } = usePermission()
  const isMobile = useResponsive().isMobile
  const { sidebarCollapsed, setSidebarCollapsed } = usePreferencesStore(
    (s) => ({ sidebarCollapsed: s.sidebarCollapsed, setSidebarCollapsed: s.setSidebarCollapsed }),
    shallow
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // 从 appRoutes 派生一级菜单（可扩展支持 children）
  const menuItems = useMemo(() => {
    const toMenuItem = (route: AppRouteObject) => {
      const title = route.meta?.title
      const icon = route.meta?.icon
      const perms = route.meta?.permissions
      const hidden = route.meta?.hidden
      if (!route.path || !title || hidden) return null
      if (perms && !perms.some(p => hasPermission(p))) return null
      return {
        key: route.path,
        icon,
        label: title
      }
    }

    return appRoutes
      .map(toMenuItem)
      .filter(Boolean) as { key: string; icon?: React.ReactNode; label: string }[]
  }, [hasPermission])

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key)
    if (isMobile) {
      setMobileMenuOpen(false)
    }
  }

  // 移动端显示汉堡菜单按钮
  if (isMobile) {
    return (
      <>
        <Button
          type="text"
          onClick={() => setMobileMenuOpen(true)}
          style={{
            position: 'fixed',
            top: '16px',
            left: '16px',
            zIndex: 1000,
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
            boxShadow: 'var(--shadow-md)',
            color: 'var(--color-text-primary)'
          }}
        />
        
        <Drawer
          title="菜单"
          placement="left"
          onClose={() => setMobileMenuOpen(false)}
          open={mobileMenuOpen}
          width={250}
          styles={{
            body: { background: 'var(--color-bg-primary)' },
            header: { background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border-light)' }
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleMenuClick}
            style={{
              borderRight: 0,
              background: 'transparent'
            }}
          />
        </Drawer>
      </>
    )
  }

  // 桌面端显示固定侧边栏
  return (
    <Sider
      width={220}
      collapsed={sidebarCollapsed}
      onCollapse={setSidebarCollapsed}
      style={{
        background: 'var(--color-bg-primary)',
        borderRight: '1px solid var(--color-border-light)',
        boxShadow: 'var(--shadow-md)'
      }}
    >
      {/* Logo区域 */}
      <div style={{
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid var(--color-border-light)',
        background: 'var(--gradient-primary)',
        color: 'var(--color-white)',
        fontSize: sidebarCollapsed ? '16px' : '18px',
        fontWeight: 'bold',
        textAlign: 'center',
        padding: '0 16px'
      }}>
        {sidebarCollapsed ? 'AD' : 'Admin Dashboard'}
      </div>

      {/* 用户信息 */}
      {!sidebarCollapsed && user && (
        <div style={{
          padding: '16px',
          borderBottom: '1px solid var(--color-border-light)',
          background: 'var(--color-background-light)'
        }}>
          <div style={{ 
            fontSize: '14px', 
            fontWeight: 'bold', 
            color: 'var(--color-text-primary)' 
          }}>
            {user.realName}
          </div>
          <div style={{ 
            fontSize: '12px', 
            color: 'var(--color-text-secondary)', 
            marginTop: '4px' 
          }}>
            {user.role === 'admin' ? '系统管理员' : 
             user.role === 'manager' ? '部门经理' : '普通员工'}
          </div>
        </div>
      )}

      {/* 菜单区域 */}
      <div style={{ 
        paddingTop: '16px',
        height: 'calc(100vh - 64px)',
        overflowY: 'auto'
      }}>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{
            borderRight: 0,
            background: 'transparent'
          }}
          className="custom-sidebar-menu"
        />
      </div>

      <style>{`
        .custom-sidebar-menu .ant-menu-item {
          height: 56px !important;
          line-height: 56px !important;
          margin: 4px 12px !important;
          border-radius: 8px !important;
          transition: var(--transition-fast) !important;
          color: var(--color-text-primary) !important;
        }
        
        .custom-sidebar-menu .ant-menu-item:hover {
          background-color: var(--color-background-light) !important;
          color: var(--color-primary) !important;
        }
        
        .custom-sidebar-menu .ant-menu-item-selected {
          background-color: var(--color-primary) !important;
          color: var(--color-white) !important;
          border-right: 3px solid var(--color-primary) !important;
        }
        
        .custom-sidebar-menu .ant-menu-item .anticon {
          font-size: 16px !important;
          margin-right: 12px !important;
          color: var(--color-text-primary) !important;
        }
        
        .custom-sidebar-menu .ant-menu-item-selected .anticon {
          color: var(--color-white) !important;
        }
        
        .custom-sidebar-menu .ant-menu-item:hover .anticon {
          color: var(--color-primary) !important;
        }
      `}</style>
    </Sider>
  )
}

export default Sidebar
