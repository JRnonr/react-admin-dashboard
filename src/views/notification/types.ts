export interface Notification {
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

export interface NotificationSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  workflowNotifications: boolean
  systemNotifications: boolean
  quietHours: {
    enabled: boolean
    startTime: string
    endTime: string
  }
}

export interface NotificationStats {
  totalCount: number
  unreadCount: number
  todayCount: number
  weeklyCount: number
  monthlyCount: number
  categoryDistribution: {
    system: number
    workflow: number
    attendance: number
    document: number
    other: number
  }
} 