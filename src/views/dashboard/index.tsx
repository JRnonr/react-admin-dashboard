/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, Suspense } from 'react'
import { Card, Row, Col, Statistic, List, Progress, Typography } from 'antd'
import { 
  UserOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined,
  TrophyOutlined,
  RiseOutlined
} from '@ant-design/icons'
import useResponsive from '../../hooks/useResponsive'
import { get } from '../../api/request'

const { Text } = Typography

const LazyCharts = React.lazy(() => import('./Charts'))
import ChartsEager from './Charts'
const USE_LAZY = import.meta.env.VITE_LAZY_CHARTS !== '0'

const Dashboard: React.FC = () => {
  const { isMobile } = useResponsive()
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    todayAttendance: 0,
    pendingApprovals: 0,
    attendanceRate: 0,
    performanceRate: 0
  })
  const [attendanceData, setAttendanceData] = useState<any[]>([])
  const [departmentData, setDepartmentData] = useState<any[]>([])
  const [workflowData, setWorkflowData] = useState<any[]>([])
  const [performanceData, setPerformanceData] = useState<any[]>([])
  const [recentActivities, setRecentActivities] = useState<any[]>([])
  const [pendingItems, setPendingItems] = useState<any[]>([])
  const [showCharts, setShowCharts] = useState(!USE_LAZY)

  // 获取仪表板数据
  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const { data }: any = await get('/stats')
      
      if (data && data.dashboard) {
        setStats(data.dashboard)
      } else {
        setStats({
          totalEmployees: 0,
          activeEmployees: 0,
          todayAttendance: 0,
          pendingApprovals: 0,
          attendanceRate: 0,
          performanceRate: 0
        })
      }

      if (data && data.attendance) {
        setAttendanceData(data.attendance)
      }

      if (data && data.departments) {
        setDepartmentData(data.departments)
      }

      if (data && data.workflow) {
        setWorkflowData(data.workflow)
      }

      if (data && data.performance) {
        setPerformanceData(data.performance)
      }

      if (data && data.activities) {
        setRecentActivities(data.activities)
      }

      if (data && data.pending) {
        setPendingItems(data.pending)
      }

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  useEffect(() => {
    if (!USE_LAZY) return
    const schedule = (cb: () => void) => {
      if (typeof (window as any).requestIdleCallback === 'function') {
        (window as any).requestIdleCallback(cb, { timeout: 1500 })
      } else {
        setTimeout(cb, 800)
      }
    }
    schedule(() => setShowCharts(true))
  }, [])

  return (
    <div style={{ padding: '24px' }}>
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={12} sm={12} md={6} lg={6} xl={6}>
          <Card 
            loading={loading}
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '12px'
            }}
            styles={{ body: { padding: '20px' } }}
          >
            <Statistic
              title={<Text style={{ color: 'white', fontSize: '14px' }}>员工总数</Text>}
              value={stats.totalEmployees}
              prefix={<UserOutlined style={{ color: 'white', fontSize: '20px' }} />}
              valueStyle={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div style={{ marginTop: '8px' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                <RiseOutlined /> 较上月增长 5%
              </Text>
            </div>
          </Card>
        </Col>
        
        <Col xs={12} sm={12} md={6} lg={6} xl={6}>
          <Card 
            loading={loading}
            style={{ 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              border: 'none',
              borderRadius: '12px'
            }}
            styles={{ body: { padding: '20px' } }}
          >
            <Statistic
              title={<Text style={{ color: 'white', fontSize: '14px' }}>今日出勤</Text>}
              value={stats.todayAttendance}
              prefix={<ClockCircleOutlined style={{ color: 'white', fontSize: '20px' }} />}
              valueStyle={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div style={{ marginTop: '8px' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                出勤率 {stats.attendanceRate}%
              </Text>
            </div>
          </Card>
        </Col>
        
        <Col xs={12} sm={12} md={6} lg={6} xl={6}>
          <Card 
            loading={loading}
            style={{ 
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              border: 'none',
              borderRadius: '12px'
            }}
            styles={{ body: { padding: '20px' } }}
          >
            <Statistic
              title={<Text style={{ color: 'white', fontSize: '14px' }}>待审批</Text>}
              value={stats.pendingApprovals}
              prefix={<CheckCircleOutlined style={{ color: 'white', fontSize: '20px' }} />}
              valueStyle={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div style={{ marginTop: '8px' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                需要及时处理
              </Text>
            </div>
          </Card>
        </Col>
        
        <Col xs={12} sm={12} md={6} lg={6} xl={6}>
          <Card 
            loading={loading}
            style={{ 
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              border: 'none',
              borderRadius: '12px'
            }}
            styles={{ body: { padding: '20px' } }}
          >
            <Statistic
              title={<Text style={{ color: 'white', fontSize: '14px' }}>绩效评分</Text>}
              value={stats.performanceRate}
              prefix={<TrophyOutlined style={{ color: 'white', fontSize: '20px' }} />}
              valueStyle={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}
              suffix="%"
            />
            <div style={{ marginTop: '8px' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                整体表现优秀
              </Text>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 图表区域（懒加载 + 空闲时挂载 / 立即加载） */}
      {(USE_LAZY ? showCharts : true) && (
        USE_LAZY ? (
          <Suspense fallback={null}>
            <LazyCharts 
              isMobile={isMobile}
              attendanceData={attendanceData}
              departmentData={departmentData}
              workflowData={workflowData}
              performanceData={performanceData}
            />
          </Suspense>
        ) : (
          <ChartsEager 
            isMobile={isMobile}
            attendanceData={attendanceData}
            departmentData={departmentData}
            workflowData={workflowData}
            performanceData={performanceData}
          />
        )
      )}

      {/* 最近活动和待处理事项 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title="最近活动" 
            size="small"
            loading={loading}
            style={{ height: '100%' }}
          >
            <List
              size="small"
              dataSource={recentActivities}
              renderItem={(item: any) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <img 
                        src={item.avatar} 
                        alt={item.user}
                        style={{ width: 32, height: 32, borderRadius: '50%' }}
                      />
                    }
                    title={
                      <div style={{ fontWeight: 'bold' }}>
                        {item.user} {item.action}
                      </div>
                    }
                    description={item.time}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title="待处理事项" 
            size="small"
            loading={loading}
            style={{ height: '100%' }}
          >
            <List
              size="small"
              dataSource={pendingItems}
              renderItem={(item: any) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div style={{ fontWeight: 'bold' }}>
                        {item.title}
                      </div>
                    }
                    description={
                      <div>
                        <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
                          {item.type} • {item.time}
                        </div>
                        <Progress 
                          percent={item.progress} 
                          size="small" 
                          status={item.priority === 'high' ? 'exception' : 'normal'}
                        />
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard 