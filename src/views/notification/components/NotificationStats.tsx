import React from 'react'
import { Card, Row, Col, Statistic, Progress, Typography } from 'antd'
import { 
  BellOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  BarChartOutlined 
} from '@ant-design/icons'
import { NotificationStats as StatsType } from '../types'

const { Title } = Typography

interface NotificationStatsProps {
  stats: StatsType
}

const NotificationStats: React.FC<NotificationStatsProps> = ({ stats }) => {
  const totalNotifications = stats.totalCount
  const readRate = totalNotifications > 0 ? ((totalNotifications - stats.unreadCount) / totalNotifications) * 100 : 0

  const categoryData = [
    { name: '系统通知', value: stats.categoryDistribution.system, color: '#ff4d4f' },
    { name: '工作流通知', value: stats.categoryDistribution.workflow, color: '#52c41a' },
    { name: '考勤通知', value: stats.categoryDistribution.attendance, color: '#1890ff' },
    { name: '文档通知', value: stats.categoryDistribution.document, color: '#722ed1' },
    { name: '其他通知', value: stats.categoryDistribution.other, color: '#faad14' }
  ]

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        <BarChartOutlined /> 通知统计
      </Title>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总通知数"
              value={stats.totalCount}
              prefix={<BellOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="未读通知"
              value={stats.unreadCount}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="今日通知"
              value={stats.todayCount}
              prefix={<BellOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="已读率"
              value={readRate}
              prefix={<CheckCircleOutlined />}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 分类统计 */}
      <Row gutter={16}>
        <Col span={12}>
          <Card title="通知分类分布" size="small">
            {categoryData.map((item, index) => (
              <div key={index} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>{item.name}</span>
                  <span>{item.value}</span>
                </div>
                <Progress 
                  percent={totalNotifications > 0 ? (item.value / totalNotifications) * 100 : 0}
                  strokeColor={item.color}
                  showInfo={false}
                  size="small"
                />
              </div>
            ))}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="时间趋势" size="small">
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>本周通知</span>
                <span>{stats.weeklyCount}</span>
              </div>
              <Progress 
                percent={stats.weeklyCount > 0 ? (stats.weeklyCount / Math.max(stats.weeklyCount, stats.monthlyCount)) * 100 : 0}
                strokeColor="#1890ff"
                showInfo={false}
                size="small"
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>本月通知</span>
                <span>{stats.monthlyCount}</span>
              </div>
              <Progress 
                percent={100}
                strokeColor="#52c41a"
                showInfo={false}
                size="small"
              />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default NotificationStats 