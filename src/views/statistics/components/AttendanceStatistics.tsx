import React from 'react'
import { Card, Row, Col, Statistic, Progress } from 'antd'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  Cell,
  LabelList
} from 'recharts'
import { AttendanceStats } from '../types'

interface AttendanceStatisticsProps {
  stats: AttendanceStats
  dateRange?: [string, string]
  departmentFilter?: string
}

const AttendanceStatistics: React.FC<AttendanceStatisticsProps> = ({ stats }) => {
  const attendanceStatusData = [
    { status: '正常出勤', count: stats.presentDays, color: '#52c41a' },
    { status: '迟到', count: stats.lateDays, color: '#faad14' },
    { status: '早退', count: stats.earlyLeaveDays, color: '#1890ff' },
    { status: '缺勤', count: stats.absentDays, color: '#ff4d4f' },
    { status: '请假', count: stats.leaveDays, color: '#722ed1' }
  ]

  const monthlyTrendData = stats.monthlyAttendance.map(item => ({
    month: item.month,
    present: item.presentDays,
    absent: item.absentDays,
    late: item.lateDays
  }))

  const departmentAttendanceData = stats.departmentAttendance.map(item => ({
    department: item.departmentName,
    rate: item.averageAttendanceRate,
    employees: item.totalEmployees,
    rateLabel: `${item.averageAttendanceRate}%`
  }))

  const totalRate = Math.round((stats.presentDays / stats.totalDays) * 100)

  return (
    <div>
      <Row gutter={16}>
        <Col span={8}>
          <Card title="出勤率统计" style={{ marginBottom: 16 }}>
            <Statistic
              title="总体出勤率"
              value={totalRate}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
            />
            <Progress percent={totalRate} status="active" />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="工时统计" style={{ marginBottom: 16 }}>
            <Statistic
              title="平均工时"
              value={stats.averageWorkHours}
              suffix="小时/天"
              valueStyle={{ color: '#1890ff' }}
            />
            <Statistic
              title="总加班时长"
              value={stats.totalOvertimeHours}
              suffix="小时"
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="考勤详情" style={{ marginBottom: 16 }}>
            <Statistic
              title="正常出勤"
              value={stats.presentDays}
              suffix={`/ ${stats.totalDays}天`}
              valueStyle={{ color: '#52c41a' }}
            />
            <Statistic
              title="异常考勤"
              value={stats.lateDays + stats.earlyLeaveDays + stats.absentDays}
              suffix="天"
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="月度考勤趋势" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <LineChart data={monthlyTrendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="present" name="出勤" stroke="#52c41a" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="late" name="迟到" stroke="#faad14" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="absent" name="缺勤" stroke="#ff4d4f" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="考勤状态分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={attendanceStatusData} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="status" width={80} />
                  <Tooltip />
                  <Bar dataKey="count" name="数量">
                    {attendanceStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                    <LabelList dataKey="count" position="right" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Card title="部门考勤率对比" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={departmentAttendanceData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" interval={0} angle={0} height={50} />
                  <YAxis tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip />
                  <Bar dataKey="rate" name="出勤率" fill="#1890ff">
                    <LabelList dataKey="rateLabel" position="top" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default AttendanceStatistics