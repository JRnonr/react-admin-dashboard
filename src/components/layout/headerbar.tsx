import React, { useState, useEffect } from 'react'
import { Layout, Breadcrumb, Button, Avatar, Dropdown, Badge } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../../store/auth'
import { useNotificationStore } from '../../store/notification'
import GlobalSearch from '../GlobalSearch'
import ThemeToggle from '../ThemeToggle'
import { 
  UserOutlined, 
  LogoutOutlined, 
  BellOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { shallow } from 'zustand/shallow'

const { Header } = Layout

const Headerbar: React.FC = () => {
  const unreadCount = useNotificationStore((s) => s.unreadCount)
  const { user, logout } = useAuthStore((s) => ({ user: s.user, logout: s.logout }), shallow)
  const navigate = useNavigate()
  const location = useLocation()
  const [isNotificationPage, setIsNotificationPage] = useState(false)

  // 检查当前是否在通知页面
  useEffect(() => {
    setIsNotificationPage(location.pathname === '/notification')
  }, [location.pathname])

  // 处理通知按钮点击
  const handleNotificationClick = () => {
    if (location.pathname === '/notification') {
      navigate(-1)
    } else {
      navigate('/notification')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const breadcrumbs = [
    {
      title: '首页',
      href: '/dashboard'
    },
    {
      title: location.pathname.split('/')[1] || '首页'
    }
  ]

  const menuProps: MenuProps = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: '个人资料',
        onClick: () => navigate('/profile')
      },

      {
        type: 'divider' as const
      },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: '退出登录',
        onClick: handleLogout
      }
    ]
  }

  return (
    <Header style={{ 
      padding: '0 24px', 
      background: 'var(--color-bg-primary)', 
      borderBottom: '1px solid var(--color-border-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Breadcrumb 
          items={breadcrumbs} 
          style={{ color: 'var(--color-text-primary)' }}
        />
        </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* 全局搜索 */}
        <GlobalSearch />
        
        {/* 主题切换 */}
        <ThemeToggle />
        
        {/* 消息通知 */}
        <Badge count={unreadCount} size="small">
          <Button
            type="text"
            icon={<BellOutlined />}
            onClick={handleNotificationClick}
            style={{ 
              display: 'flex', 
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              color: isNotificationPage ? 'var(--color-primary)' : 'var(--color-text-primary)'
            }}
          />
        </Badge>

        {/* 用户菜单 */}
        <Dropdown menu={menuProps} placement="bottomRight">
          <Button type="text" style={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              size="small" 
              src={user?.avatar}
              icon={!user?.avatar ? <UserOutlined /> : undefined}
            />
            <span style={{ marginLeft: 8, color: 'var(--color-text-primary)' }}>
              {user?.realName || '用户'}
            </span>
            <span style={{ 
              marginLeft: 8, 
              fontSize: '12px', 
              color: 'var(--color-text-secondary)',
              background: 'var(--color-background-light)',
              padding: '2px 6px',
              borderRadius: '4px'
            }}>
              {user?.role === 'admin' ? '管理员' : 
               user?.role === 'manager' ? '经理' : '员工'}
            </span>
          </Button>
        </Dropdown>
      </div>
    </Header>
  )
}

export default Headerbar
