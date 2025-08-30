import React, { useState, useMemo } from 'react'
import { Layout, Drawer, Button, Space, Typography, Avatar, Divider } from 'antd'
import { 
  MenuOutlined, 
  CloseOutlined, 
  UserOutlined,
  BellOutlined,
  LogoutOutlined
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { usePermission } from '../../permissions/usePermission'
import { useNotificationStore } from '../../store/notification'
import useAuthStore from '../../store/auth'
import ThemeToggle from '../ThemeToggle'
import BottomNavigation from '../mobile/BottomNavigation'
import OfflineIndicator from '../mobile/OfflineIndicator'
import { shallow } from 'zustand/shallow'
import { appRoutes } from '../../router/appRoutes'

const { Header, Content } = Layout
const { Title } = Typography

interface MobileLayoutProps {
  children: React.ReactNode
}

interface MenuItemLike {
  key: string
  icon: React.ReactNode
  label: string
  badge?: number
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
  const [drawerVisible, setDrawerVisible] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { hasPermission } = usePermission()
  const unreadCount = useNotificationStore((s) => s.unreadCount)
  const { user, logout } = useAuthStore((s) => ({ user: s.user, logout: s.logout }), shallow)

  const menuItems: MenuItemLike[] = useMemo(() => {
    const items: MenuItemLike[] = []
    for (const route of appRoutes) {
      const meta = route.meta
      if (!route.path || !meta || meta.hidden) continue
      if (meta.permissions && !meta.permissions.some(p => hasPermission(p))) continue
      items.push({ key: route.path, icon: meta.icon || <UserOutlined />, label: meta.title || route.path })
    }

    // 追加特例：手势演示、通知带角标
    items.push({ key: '/gesture-demo', icon: <UserOutlined />, label: '手势演示' })
    const notif = items.find(i => i.key === '/notification')
    if (notif) notif.badge = unreadCount

    return items
  }, [hasPermission, unreadCount])

  const handleMenuClick = (key: string) => {
    navigate(key)
    setDrawerVisible(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const renderMenuItem = (item: MenuItemLike) => (
    <div
      key={item.key}
      onClick={() => handleMenuClick(item.key)}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        cursor: 'pointer',
        borderRadius: '8px',
        marginBottom: '4px',
        color: 'var(--color-text-primary)',
        backgroundColor: location.pathname === item.key ? 'var(--color-primary)' : 'transparent',
        transition: 'var(--transition-fast)'
      }}
    >
      <span style={{ marginRight: '12px', fontSize: '16px' }}>
        {item.icon}
      </span>
      <span style={{ flex: 1 }}>{item.label}</span>
      {item.badge && item.badge > 0 && (
        <span style={{
          backgroundColor: 'var(--color-error)',
          color: 'white',
          borderRadius: '10px',
          padding: '2px 6px',
          fontSize: '12px',
          minWidth: '20px',
          textAlign: 'center'
        }}>
          {item.badge}
        </span>
      )}
    </div>
  )

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--color-bg-primary)' }}>
      <Header style={{
        padding: '0 16px',
        background: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '60px'
      }}>
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setDrawerVisible(true)}
          style={{ fontSize: '18px', color: 'var(--color-text-primary)' }}
        />
        
        <Title level={4} style={{ 
          margin: 0, 
          color: 'var(--color-text-primary)',
          fontSize: '18px'
        }}>
          管理系统
        </Title>
        
        <Space>
          <ThemeToggle />
          <Button
            type="text"
            icon={<BellOutlined />}
            onClick={() => navigate('/notification')}
            style={{ color: 'var(--color-text-primary)' }}
          />
        </Space>
      </Header>

      <Content style={{ 
        padding: '16px',
        background: 'var(--color-bg-primary)',
        minHeight: 'calc(100vh - 120px)'
      }}>
        {children}
      </Content>

      <OfflineIndicator />
      <BottomNavigation />

      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--color-text-primary)' }}>菜单</span>
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => setDrawerVisible(false)}
              style={{ color: 'var(--color-text-primary)' }}
            />
          </div>
        }
        placement="left"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={280}
        styles={{
          body: { padding: '16px', background: 'var(--color-bg-primary)' },
          header: { background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border-light)' }
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <Avatar 
              size={48} 
              src={user?.avatar}
              icon={!user?.avatar ? <UserOutlined /> : undefined}
            />
            <div style={{ marginLeft: '12px' }}>
              <div style={{ 
                fontSize: '16px', 
                fontWeight: 'bold',
                color: 'var(--color-text-primary)'
              }}>
                {user?.realName || '用户'}
              </div>
              <div style={{ 
                fontSize: '12px',
                color: 'var(--color-text-secondary)'
              }}>
                {user?.role === 'admin' ? '管理员' : 
                 user?.role === 'manager' ? '经理' : '员工'}
              </div>
            </div>
          </div>
          
          <Button
            type="text"
            icon={<UserOutlined />}
            onClick={() => {
              navigate('/profile')
              setDrawerVisible(false)
            }}
            style={{ 
              width: '100%',
              textAlign: 'left',
              color: 'var(--color-text-primary)'
            }}
          >
            个人资料
          </Button>
        </div>

        <Divider style={{ margin: '16px 0', borderColor: 'var(--color-border-light)' }} />

        <div>
          {menuItems.map(renderMenuItem)}
        </div>
        
        <Divider style={{ margin: '16px 0', borderColor: 'var(--color-border-light)' }} />

        <Button
          type="text"
          icon={<LogoutOutlined />}
          onClick={handleLogout}
          style={{ 
            width: '100%',
            textAlign: 'left',
            color: 'var(--color-error)'
          }}
        >
          退出登录
        </Button>
      </Drawer>
    </Layout>
  )
}

export default MobileLayout 