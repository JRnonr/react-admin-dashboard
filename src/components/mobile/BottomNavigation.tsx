import React from 'react'
import { Badge } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { useNotificationStore } from '../../store/notification'
import {
  DashboardOutlined,
  TeamOutlined,
  BankOutlined,
  ClockCircleOutlined,
  BellOutlined
} from '@ant-design/icons'

const BottomNavigation: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const unreadCount = useNotificationStore((s) => s.unreadCount)

  const tabs = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: '首页'
    },
    {
      key: '/employee',
      icon: <TeamOutlined />,
      label: '员工'
    },
    {
      key: '/department',
      icon: <BankOutlined />,
      label: '部门'
    },
    {
      key: '/attendance',
      icon: <ClockCircleOutlined />,
      label: '考勤'
    },
    {
      key: '/notification',
      icon: <BellOutlined />,
      label: '通知',
      badge: unreadCount
    }
  ]

  const handleTabClick = (key: string) => {
    navigate(key)
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '60px',
      background: 'var(--color-bg-primary)',
      borderTop: '1px solid var(--color-border-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      zIndex: 1000,
      boxShadow: 'var(--shadow-lg)'
    }}>
      {tabs.map((tab) => (
        <div
          key={tab.key}
          onClick={() => handleTabClick(tab.key)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            height: '100%',
            cursor: 'pointer',
            padding: '8px 4px',
            borderRadius: '8px',
            margin: '0 4px',
            backgroundColor: location.pathname === tab.key ? 'var(--color-primary)' : 'transparent',
            color: location.pathname === tab.key ? 'var(--color-white)' : 'var(--color-text-primary)',
            transition: 'var(--transition-fast)'
          }}
        >
          <div style={{ position: 'relative' }}>
            {tab.icon}
            {tab.badge && tab.badge > 0 && (
              <Badge
                count={tab.badge}
                size="small"
                style={{
                  position: 'absolute',
                  top: -8,
                  right: -8,
                  backgroundColor: 'var(--color-error)'
                }}
              />
            )}
          </div>
          <div style={{
            fontSize: '12px',
            marginTop: '4px',
            textAlign: 'center'
          }}>
            {tab.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default BottomNavigation