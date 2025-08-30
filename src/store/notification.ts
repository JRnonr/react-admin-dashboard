import { create } from 'zustand'

interface Notification {
  id: string
  title: string
  content: string
  type: 'info' | 'success' | 'warning' | 'error'
  category: 'system' | 'workflow' | 'attendance' | 'document' | 'other'
  isRead: boolean
  createdAt: string
  updatedAt: string
  senderId?: string
  senderName?: string
  targetId?: string
  targetType?: 'user' | 'role' | 'all'
  actionUrl?: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
}

interface NotificationSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  soundEnabled: boolean
}

interface NotificationState {
  unreadCount: number
  notifications: Notification[]
  settings: NotificationSettings
  setUnreadCount: (count: number) => void
  setNotifications: (notifications: Notification[]) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  deleteNotification: (id: string) => void
  updateSettings: (settings: Partial<NotificationSettings>) => void
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  unreadCount: 2, // 初始未读数量（2条未读消息）
  notifications: [
    {
      id: '1',
      title: '工作流审批通知',
      content: '您有一个新的请假申请需要审批',
      type: 'info',
      category: 'workflow',
      isRead: false,
      createdAt: '2024-01-25T10:30:00Z',
      updatedAt: '2024-01-25T10:30:00Z',
      senderId: '1',
      senderName: '系统',
      targetId: '1',
      targetType: 'user',
      actionUrl: '/workflow',
      priority: 'high'
    },
    {
      id: '2',
      title: '考勤异常提醒',
      content: '检测到您今日考勤异常，请及时处理',
      type: 'warning',
      category: 'attendance',
      isRead: false,
      createdAt: '2024-01-25T09:15:00Z',
      updatedAt: '2024-01-25T09:15:00Z',
      senderId: '1',
      senderName: '考勤系统',
      targetId: '1',
      targetType: 'user',
      actionUrl: '/attendance',
      priority: 'medium'
    },
    {
      id: '3',
      title: '系统维护通知',
      content: '系统将于今晚22:00-24:00进行维护，期间可能影响正常使用',
      type: 'info',
      category: 'system',
      isRead: true,
      createdAt: '2024-01-24T16:00:00Z',
      updatedAt: '2024-01-24T16:00:00Z',
      senderId: '1',
      senderName: '系统管理员',
      targetId: 'all',
      targetType: 'all',
      priority: 'low'
    },
    {
      id: '4',
      title: '文档更新通知',
      content: '您关注的文档《员工手册》已更新',
      type: 'success',
      category: 'document',
      isRead: true,
      createdAt: '2024-01-24T14:30:00Z',
      updatedAt: '2024-01-24T14:30:00Z',
      senderId: '1',
      senderName: '文档系统',
      targetId: '1',
      targetType: 'user',
      actionUrl: '/document',
      priority: 'low'
    }
  ],
  settings: {
    emailNotifications: true,
    pushNotifications: true,
    soundEnabled: false
  },
  setUnreadCount: (count) => set({ unreadCount: count }),
  setNotifications: (notifications) => set({ notifications }),
  markAsRead: (id) => {
    const { notifications } = get()
    const updatedNotifications = notifications.map(notification =>
      notification.id === id ? { ...notification, isRead: true } : notification
    )
    const unreadCount = updatedNotifications.filter(n => !n.isRead).length
    set({ notifications: updatedNotifications, unreadCount })
  },
  markAllAsRead: () => {
    const { notifications } = get()
    const updatedNotifications = notifications.map(notification => ({ ...notification, isRead: true }))
    set({ notifications: updatedNotifications, unreadCount: 0 })
  },
  addNotification: (notification) => {
    const { notifications } = get()
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    const updatedNotifications = [newNotification, ...notifications]
    const unreadCount = updatedNotifications.filter(n => !n.isRead).length
    set({ notifications: updatedNotifications, unreadCount })
  },
  deleteNotification: (id) => {
    const { notifications } = get()
    const updatedNotifications = notifications.filter(notification => notification.id !== id)
    const unreadCount = updatedNotifications.filter(n => !n.isRead).length
    set({ notifications: updatedNotifications, unreadCount })
  },
  updateSettings: (newSettings) => {
    const currentSettings = get().settings
    set({ settings: { ...currentSettings, ...newSettings } })
  }
}))

// 添加默认导出
export default useNotificationStore 