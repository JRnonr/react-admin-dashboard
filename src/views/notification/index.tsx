import React, { useState } from 'react'
import { Card, Tabs, Badge, Button, Space, App } from 'antd'
import { 
  BellOutlined, 
  PlusOutlined 
} from '@ant-design/icons'
import NotificationList from './components/NotificationList'
import NotificationSettings from './components/NotificationSettings'
import NotificationStats from './components/NotificationStats'
import { NotificationSettings as SettingsType, NotificationStats as StatsType } from './types'
import { usePermission } from '../../permissions/usePermission'
import { useNotificationStore } from '../../store/notification'
import PageHeader from '../../components/PageHeader'

const NotificationManagement: React.FC = () => {
  const { message: antdMessage } = App.useApp()
  const { hasPermission } = usePermission()
  const [activeTab, setActiveTab] = useState('list')
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState<SettingsType>({
    emailNotifications: true,
    pushNotifications: true,
    workflowNotifications: true,
    systemNotifications: true,
    quietHours: {
      enabled: false,
      startTime: '22:00',
      endTime: '08:00'
    }
  })

  // 使用全局通知状态
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification
  } = useNotificationStore()

  // 标记为已读
  const handleMarkAsRead = async (id: string) => {
    try {
      setLoading(true)
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // 使用全局 store 方法
      markAsRead(id)
      
      antdMessage.success('已标记为已读')
    } catch (error) {
      antdMessage.error('操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 全部标记为已读
  const handleMarkAllAsRead = async () => {
    try {
      setLoading(true)
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // 使用全局 store 方法
      markAllAsRead()
      
      antdMessage.success('已全部标记为已读')
    } catch (error) {
      antdMessage.error('操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 删除通知
  const handleDelete = async (id: string) => {
    try {
      setLoading(true)
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // 使用全局 store 方法
      deleteNotification(id)
      
      antdMessage.success('通知已删除')
    } catch (error) {
      antdMessage.error('删除失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 删除所有通知
  const handleDeleteAll = async () => {
    try {
      setLoading(true)
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // 清空所有通知
      notifications.forEach(notification => {
        deleteNotification(notification.id)
      })
      
      antdMessage.success('已清空所有通知')
    } catch (error) {
      antdMessage.error('操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 保存设置
  const handleSaveSettings = async (newSettings: SettingsType) => {
    try {
      setLoading(true)
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSettings(newSettings)
      
      antdMessage.success('设置保存成功')
    } catch (error) {
      antdMessage.error('保存失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 获取统计数据
  const getStats = (): StatsType => {
    const totalCount = notifications.length
    const unreadCount = notifications.filter(item => !item.isRead).length
    const todayCount = notifications.filter(item => {
      const today = new Date().toDateString()
      const notificationDate = new Date(item.createdAt).toDateString()
      return today === notificationDate
    }).length

    const weeklyCount = notifications.filter(item => {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return new Date(item.createdAt) >= weekAgo
    }).length

    const monthlyCount = notifications.filter(item => {
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      return new Date(item.createdAt) >= monthAgo
    }).length

    const categoryDistribution = {
      system: notifications.filter(item => item.category === 'system').length,
      workflow: notifications.filter(item => item.category === 'workflow').length,
      attendance: notifications.filter(item => item.category === 'attendance').length,
      document: notifications.filter(item => item.category === 'document').length,
      other: notifications.filter(item => item.category === 'other').length
    }

    return {
      totalCount,
      unreadCount,
      todayCount,
      weeklyCount,
      monthlyCount,
      categoryDistribution
    }
  }

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <PageHeader
          title={
            <Space size="small" align="center">
              <Badge count={unreadCount} showZero offset={[110, -8]}>
                <BellOutlined />
              </Badge>
              通知中心
            </Space>
          }
          extra={
            <Button icon={<PlusOutlined />} disabled={!hasPermission('notification:create')}>
              新建通知
            </Button>
          }
        />

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            { key: 'list', label: '通知列表', children: (
              <NotificationList
                notifications={notifications}
                loading={loading}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
                onDelete={handleDelete}
                onDeleteAll={handleDeleteAll}
              />
            ) },
            { key: 'stats', label: '统计分析', children: (
              <NotificationStats stats={getStats()} />
            ) },
            { key: 'settings', label: '通知设置', children: (
              <NotificationSettings settings={settings} onSave={handleSaveSettings} loading={loading} />
            ) },
          ]}
        />
      </Card>
    </div>
  )
}

export default NotificationManagement 