import React from 'react'
import { Card, Row, Col, Space } from 'antd'
import {
  LineChartOutlined,
  PieChartOutlined,
  BarChartOutlined,
  AreaChartOutlined
} from '@ant-design/icons'
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts'

type AttendanceChartPoint = { name: string; 出勤: number; 迟到: number; 请假: number }
type DepartmentChartPoint = { name: string; 人数: number; 占比: number }
type WorkflowChartPoint = { name: string; 完成: number; 进行中: number; 待处理: number }
type PerformanceChartPoint = { name: string; 人数: number }

interface ChartsProps {
  isMobile: boolean
  attendanceData: AttendanceChartPoint[]
  departmentData: DepartmentChartPoint[]
  workflowData: WorkflowChartPoint[]
  performanceData: PerformanceChartPoint[]
}

const COLORS = ['var(--color-primary)', 'var(--color-success)', 'var(--color-warning)', '#FF8042', '#8884D8', '#82CA9D', '#FFC658']

const Charts: React.FC<ChartsProps> = ({ isMobile, attendanceData, departmentData, workflowData, performanceData }) => {
  return (
    <>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title={<Space><LineChartOutlined style={{ color: '#1890ff' }} />本周考勤趋势</Space>}
            size="small"
            style={{ height: '100%' }}
          >
            <ResponsiveContainer width="100%" height={isMobile ? 180 : 220}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #d9d9d9', borderRadius: '6px' }} />
                <Legend />
                <Line type="monotone" dataKey="出勤" stroke="#1890ff" strokeWidth={3} dot={{ fill: '#1890ff', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="迟到" stroke="#ff4d4f" strokeWidth={2} dot={{ fill: '#ff4d4f', strokeWidth: 2, r: 3 }} />
                <Line type="monotone" dataKey="请假" stroke="#faad14" strokeWidth={2} dot={{ fill: '#faad14', strokeWidth: 2, r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title={<Space><PieChartOutlined style={{ color: '#52c41a' }} />部门人员分布</Space>}
            size="small"
            style={{ height: '100%' }}
          >
            <ResponsiveContainer width="100%" height={isMobile ? 180 : 220}>
              <PieChart>
                <Pie data={departmentData} cx="50%" cy="50%" labelLine={false} label={({ name, 占比 }) => `${name}: ${占比}%`} outerRadius={isMobile ? 60 : 80} fill="#8884d8" dataKey="人数">
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #d9d9d9', borderRadius: '6px' }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title={<Space><BarChartOutlined style={{ color: '#722ed1' }} />工作流执行状态</Space>}
            size="small"
            style={{ height: '100%' }}
          >
            <ResponsiveContainer width="100%" height={isMobile ? 180 : 220}>
              <BarChart data={workflowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #d9d9d9', borderRadius: '6px' }} />
                <Legend />
                <Bar dataKey="完成" fill="#52c41a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="进行中" fill="#1890ff" radius={[4, 4, 0, 0]} />
                <Bar dataKey="待处理" fill="#faad14" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
          <Card 
            title={<Space><AreaChartOutlined style={{ color: '#13c2c2' }} />员工绩效分布</Space>}
            size="small"
            style={{ height: '100%' }}
          >
            <ResponsiveContainer width="100%" height={isMobile ? 180 : 220}>
              <AreaChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #d9d9d9', borderRadius: '6px' }} />
                <Area type="monotone" dataKey="人数" stroke="#13c2c2" fill="#13c2c2" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default Charts 