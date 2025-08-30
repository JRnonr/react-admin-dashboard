import React from 'react'
import { Card, Row, Col, Statistic } from 'antd'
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
import { SalaryStats } from '../types'

interface SalaryStatisticsProps {
  stats: SalaryStats
  dateRange?: [string, string]
  departmentFilter?: string
}

type SalaryRange = { range: string; employeeCount: number; percentage: number }

type DeptSalary = { departmentName: string; averageSalary: number; totalSalary: number; employeeCount: number }

type PositionSalary = { position: string; averageSalary: number; employeeCount: number }

const COLORS = ['#1890ff', '#52c41a', '#faad14', '#ff4d4f', '#722ed1']

const SalaryStatistics: React.FC<SalaryStatisticsProps> = ({ stats }) => {
  const salaryDistributionData = stats.salaryDistribution.map((item: SalaryRange, idx: number) => ({
    range: item.range,
    count: item.employeeCount,
    percentage: item.percentage,
    color: COLORS[idx % COLORS.length]
  }))

  const departmentSalaryData = stats.departmentSalary.map((item: DeptSalary) => ({
    department: item.departmentName,
    averageSalary: item.averageSalary,
    totalSalary: item.totalSalary,
    employeeCount: item.employeeCount,
    avgLabel: String(item.averageSalary)
  }))

  const positionSalaryData = stats.positionSalary.map((item: PositionSalary) => ({
    position: item.position,
    averageSalary: item.averageSalary,
    employeeCount: item.employeeCount
  }))

  return (
    <div>
      <Row gutter={16}>
        <Col span={6}>
          <Card title="薪资概览" style={{ marginBottom: 16 }}>
            <Statistic title="总薪资支出" value={stats.totalSalary} suffix="元" valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card title="平均薪资" style={{ marginBottom: 16 }}>
            <Statistic title="人均薪资" value={stats.averageSalary} suffix="元" valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card title="薪资范围" style={{ marginBottom: 16 }}>
            <Statistic title="最低薪资" value={stats.minSalary} suffix="元" valueStyle={{ color: '#faad14' }} />
            <Statistic title="最高薪资" value={stats.maxSalary} suffix="元" valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card title="薪资分布" style={{ marginBottom: 16 }}>
            <Statistic title="中位数薪资" value={Math.round((stats.minSalary + stats.maxSalary) / 2)} suffix="元" valueStyle={{ color: '#722ed1' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="薪资分布" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={salaryDistributionData} dataKey="count" nameKey="range" outerRadius={90} label>
                    {salaryDistributionData.map((entry, index) => (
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
          <Card title="部门平均薪资" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={departmentSalaryData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" interval={0} height={50} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="averageSalary" name="平均薪资" fill="#1890ff">
                    <LabelList dataKey="avgLabel" position="top" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Card title="职位薪资对比" style={{ marginBottom: 16 }}>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={positionSalaryData} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="position" width={80} />
                  <Tooltip />
                  <Bar dataKey="averageSalary" name="平均薪资" fill="#52c41a">
                    <LabelList dataKey="averageSalary" position="right" />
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

export default SalaryStatistics