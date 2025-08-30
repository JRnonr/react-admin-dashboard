import React, { useState } from 'react'
import { List, Badge, Button, Space, Tag, Typography, Popconfirm, Empty, Spin } from 'antd'
import { 
  CheckOutlined, 
  DeleteOutlined, 
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons'
import { Notification } from '../types'
import dayjs from 'dayjs'

const { Text } = Typography

interface NotificationListProps {
  notifications: Notification[]
  loading: boolean
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onDelete: (id: string) => void
  onDeleteAll: () => void
}

const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  loading,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onDeleteAll
}) => {
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([])

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />
      case 'warning':
        return <ExclamationCircleOutlined style={{ color: '#faad14' }} />
      case 'error':
        return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />
      default:
        return <InfoCircleOutlined style={{ color: '#1890ff' }} />
    }
  }

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'red'
      case 'high':
        return 'orange'
      case 'medium':
        return 'blue'
      default:
        return 'default'
    }
  }

  const getCategoryColor = (category: Notification['category']) => {
    switch (category) {
      case 'workflow':
        return 'green'
      case 'attendance':
        return 'blue'
      case 'document':
        return 'purple'
      case 'system':
        return 'red'
      default:
        return 'default'
    }
  }



  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedNotifications(notifications.map(item => item.id))
    } else {
      setSelectedNotifications([])
    }
  }

  const handleMarkSelectedAsRead = () => {
    selectedNotifications.forEach(id => onMarkAsRead(id))
    setSelectedNotifications([])
  }

  const handleDeleteSelected = () => {
    selectedNotifications.forEach(id => onDelete(id))
    setSelectedNotifications([])
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="暂无通知消息"
      />
    )
  }

  return (
    <div>
      {/* 操作栏 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 16,
        padding: '12px 16px',
        backgroundColor: '#fafafa',
        borderRadius: 6
      }}>
        <Space>
          <Button 
            size="small"
            onClick={() => handleSelectAll(selectedNotifications.length !== notifications.length)}
          >
            {selectedNotifications.length === notifications.length ? '取消全选' : '全选'}
          </Button>
          {selectedNotifications.length > 0 && (
            <>
              <Button 
                size="small" 
                type="primary"
                icon={<CheckOutlined />}
                onClick={handleMarkSelectedAsRead}
              >
                标记已读 ({selectedNotifications.length})
              </Button>
              <Popconfirm
                title="确定要删除选中的通知吗？"
                onConfirm={handleDeleteSelected}
                okText="确定"
                cancelText="取消"
              >
                <Button 
                  size="small" 
                  danger
                  icon={<DeleteOutlined />}
                >
                  删除 ({selectedNotifications.length})
                </Button>
              </Popconfirm>
            </>
          )}
        </Space>
        <Space>
          <Button 
            size="small"
            onClick={onMarkAllAsRead}
          >
            全部标记已读
          </Button>
          <Popconfirm
            title="确定要删除所有通知吗？"
            onConfirm={onDeleteAll}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              size="small" 
              danger
            >
              清空所有
            </Button>
          </Popconfirm>
        </Space>
      </div>

      {/* 通知列表 */}
      <List
        dataSource={notifications}
        renderItem={(item) => (
          <List.Item
            style={{
              padding: '16px',
              border: item.isRead ? '1px solid #f0f0f0' : '1px solid #1890ff',
              borderRadius: 6,
              marginBottom: 8,
              backgroundColor: item.isRead ? '#ffffff' : '#f6ffed',
              cursor: 'pointer'
            }}
            onClick={() => !item.isRead && onMarkAsRead(item.id)}
          >
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                  <div style={{ marginRight: 12 }}>
                    {getNotificationIcon(item.type)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                      <Text strong style={{ marginRight: 8 }}>
                        {item.title}
                      </Text>
                      {!item.isRead && (
                        <Badge status="processing" />
                      )}
                      <Tag 
                        color={getPriorityColor(item.priority)}
                        style={{ marginLeft: 8 }}
                      >
                        {item.priority === 'urgent' ? '紧急' : 
                         item.priority === 'high' ? '高' :
                         item.priority === 'medium' ? '中' : '低'}
                      </Tag>
                      <Tag 
                        color={getCategoryColor(item.category)}
                        style={{ marginLeft: 4 }}
                      >
                        {item.category === 'workflow' ? '工作流' :
                         item.category === 'attendance' ? '考勤' :
                         item.category === 'document' ? '文档' :
                         item.category === 'system' ? '系统' : '其他'}
                      </Tag>
                    </div>
                    <Text type="secondary" style={{ fontSize: 14 }}>
                      {item.content}
                    </Text>
                    <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {dayjs(item.createdAt).format('YYYY-MM-DD HH:mm')}
                      </Text>
                      {item.senderName && (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          来自: {item.senderName}
                        </Text>
                      )}
                    </div>
                  </div>
                </div>
                <Space>
                  {!item.isRead && (
                    <Button 
                      size="small" 
                      type="link"
                      icon={<CheckOutlined />}
                      onClick={(e) => {
                        e.stopPropagation()
                        onMarkAsRead(item.id)
                      }}
                    >
                      标记已读
                    </Button>
                  )}
                  <Popconfirm
                    title="确定要删除这条通知吗？"
                    onConfirm={(e) => {
                      e?.stopPropagation()
                      onDelete(item.id)
                    }}
                    okText="确定"
                    cancelText="取消"
                  >
                    <Button 
                      size="small" 
                      type="link" 
                      danger
                      icon={<DeleteOutlined />}
                      onClick={(e) => e.stopPropagation()}
                    >
                      删除
                    </Button>
                  </Popconfirm>
                </Space>
              </div>
            </div>
          </List.Item>
        )}
      />
    </div>
  )
}

export default NotificationList 