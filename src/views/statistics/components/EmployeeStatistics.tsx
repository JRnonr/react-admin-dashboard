import React from 'react'
import { Card, Row, Col, Statistic, Progress } from 'antd'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList
} from 'recharts'
import { EmployeeStats } from '../types'

interface EmployeeStatisticsProps {
  stats: EmployeeStats
  dateRange?: [string, string]
  departmentFilter?: string
}

type DepartmentDist = { departmentName: string; employeeCount: number; percentage: number }

type PositionDist = { position: string; employeeCount: number; percentage: number }

const COLORS = ['#1890ff', '#52c41a']

const EmployeeStatistics: React.FC<EmployeeStatisticsProps> = ({ stats }) => {
  const genderData = [
    { name: '男性', value: stats.genderDistribution.male, color: COLORS[0] },
    { name: '女性', value: stats.genderDistribution.female, color: COLORS[1] }
  ]

  const ageData = Object.entries(stats.ageDistribution).map(([range, count]) => ({
    range,
    count: Number(count)
  }))

  const departmentData = stats.departmentDistribution.map((item: DepartmentDist) => ({
    department: item.departmentName,
    count: item.employeeCount,
    percentage: item.percentage,
    countLabel: String(item.employeeCount)
  }))

  const positionData = stats.positionDistribution.map((item: PositionDist) => ({
    position: item.position,
    count: item.employeeCount,
    percentage: item.percentage,
    countLabel: String(item.employeeCount)
  }))

  return (
    <div>
      <Row gutter={16}>
        <Col span={12}>
          <Card title="员工状态分布" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Statistic
                  title="在职员工"
                  value={stats.activeEmployees}
                  suffix={`/ ${stats.totalEmployees}`}
                  valueStyle={{ color: '#52c41a' }}
                />
                <Progress percent={Math.round((stats.activeEmployees / stats.totalEmployees) * 100)} status="active" />
              </Col>
              <Col span={12}>
                <Statistic
                  title="离职员工"
                  value={stats.inactiveEmployees}
                  suffix={`/ ${stats.totalEmployees}`}
                  valueStyle={{ color: '#ff4d4f' }}
                />
                <Progress percent={Math.round((stats.inactiveEmployees / stats.totalEmployees) * 100)} status="exception" />
              </Col>
            </Row>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="本月人员变动" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Statistic title="新入职" value={stats.newEmployeesThisMonth} valueStyle={{ color: '#52c41a' }} suffix="人" />
              </Col>
              <Col span={12}>
                <Statistic title="离职" value={stats.resignedEmployeesThisMonth} valueStyle={{ color: '#ff4d4f' }} suffix="人" />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="性别分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={genderData} dataKey="value" nameKey="name" outerRadius={90} label>
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="年龄分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={ageData} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="range" width={80} />
                  <Tooltip />
                  <Bar dataKey="count" name="人数" fill="#1890ff">
                    <LabelList dataKey="count" position="right" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="部门人员分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={departmentData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" interval={0} height={50} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" name="人数" fill="#1890ff">
                    <LabelList dataKey="countLabel" position="top" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="职位分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={positionData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="position" interval={0} height={50} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" name="人数" fill="#52c41a">
                    <LabelList dataKey="countLabel" position="top" />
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

export default EmployeeStatistics