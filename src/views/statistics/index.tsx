import React, { useState } from 'react'
import { Card, Row, Col, Statistic, Typography, App, Tabs, DatePicker, Select, Space } from 'antd'
import { 
  BarChartOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'
import EmployeeStatistics from './components/EmployeeStatistics'
import AttendanceStatistics from './components/AttendanceStatistics'
import SalaryStatistics from './components/SalaryStatistics'
import { EmployeeStats, AttendanceStats, SalaryStats } from './types'

const { Title } = Typography
const { RangePicker } = DatePicker

const StatisticsManagement: React.FC = () => {
  const { message } = App.useApp()
  const [activeTab, setActiveTab] = useState('employee')
  const [dateRange, setDateRange] = useState<[string, string]>(['2024-01-01', '2024-12-31'])
  const [departmentFilter, setDepartmentFilter] = useState<string>('all')

  // 员工统计数据
  const [employeeStats] = useState<EmployeeStats>({
    totalEmployees: 156,
    activeEmployees: 148,
    inactiveEmployees: 8,
    newEmployeesThisMonth: 12,
    resignedEmployeesThisMonth: 3,
    genderDistribution: {
      male: 89,
      female: 67
    },
    ageDistribution: {
      '18-25': 23,
      '26-35': 67,
      '36-45': 45,
      '46-55': 18,
      '55+': 3
    },
    departmentDistribution: [
      { departmentName: '技术部', employeeCount: 45, percentage: 28.8 },
      { departmentName: '人事部', employeeCount: 12, percentage: 7.7 },
      { departmentName: '财务部', employeeCount: 8, percentage: 5.1 },
      { departmentName: '市场部', employeeCount: 25, percentage: 16.0 },
      { departmentName: '销售部', employeeCount: 35, percentage: 22.4 },
      { departmentName: '运营部', employeeCount: 31, percentage: 19.9 }
    ],
    positionDistribution: [
      { position: '工程师', employeeCount: 38, percentage: 24.4 },
      { position: '设计师', employeeCount: 15, percentage: 9.6 },
      { position: '产品经理', employeeCount: 12, percentage: 7.7 },
      { position: '销售代表', employeeCount: 28, percentage: 17.9 },
      { position: '市场专员', employeeCount: 18, percentage: 11.5 },
      { position: '人事专员', employeeCount: 8, percentage: 5.1 },
      { position: '财务专员', employeeCount: 6, percentage: 3.8 },
      { position: '运营专员', employeeCount: 25, percentage: 16.0 },
      { position: '其他', employeeCount: 6, percentage: 3.8 }
    ]
  })

  // 考勤统计数据
  const [attendanceStats] = useState<AttendanceStats>({
    totalDays: 22,
    presentDays: 18,
    absentDays: 2,
    lateDays: 1,
    earlyLeaveDays: 1,
    leaveDays: 3,
    averageWorkHours: 7.8,
    totalOvertimeHours: 12,
    monthlyAttendance: [
      { month: '1月', presentDays: 18, absentDays: 2, lateDays: 1 },
      { month: '2月', presentDays: 16, absentDays: 4, lateDays: 2 },
      { month: '3月', presentDays: 20, absentDays: 1, lateDays: 0 },
      { month: '4月', presentDays: 19, absentDays: 2, lateDays: 1 },
      { month: '5月', presentDays: 21, absentDays: 0, lateDays: 0 },
      { month: '6月', presentDays: 17, absentDays: 3, lateDays: 2 }
    ],
    departmentAttendance: [
      { departmentName: '技术部', averageAttendanceRate: 95.2, totalEmployees: 45 },
      { departmentName: '人事部', averageAttendanceRate: 98.1, totalEmployees: 12 },
      { departmentName: '财务部', averageAttendanceRate: 96.8, totalEmployees: 8 },
      { departmentName: '市场部', averageAttendanceRate: 93.5, totalEmployees: 25 },
      { departmentName: '销售部', averageAttendanceRate: 91.2, totalEmployees: 35 },
      { departmentName: '运营部', averageAttendanceRate: 94.7, totalEmployees: 31 }
    ]
  })

  // 薪资统计数据
  const [salaryStats] = useState<SalaryStats>({
    totalSalary: 2850000,
    averageSalary: 18269,
    minSalary: 8000,
    maxSalary: 35000,
    salaryDistribution: [
      { range: '8k-12k', employeeCount: 45, percentage: 28.8 },
      { range: '12k-16k', employeeCount: 52, percentage: 33.3 },
      { range: '16k-20k', employeeCount: 38, percentage: 24.4 },
      { range: '20k-25k', employeeCount: 15, percentage: 9.6 },
      { range: '25k-35k', employeeCount: 6, percentage: 3.8 }
    ],
    departmentSalary: [
      { departmentName: '技术部', averageSalary: 21500, totalSalary: 967500, employeeCount: 45 },
      { departmentName: '人事部', averageSalary: 16500, totalSalary: 198000, employeeCount: 12 },
      { departmentName: '财务部', averageSalary: 18500, totalSalary: 148000, employeeCount: 8 },
      { departmentName: '市场部', averageSalary: 19500, totalSalary: 487500, employeeCount: 25 },
      { departmentName: '销售部', averageSalary: 17500, totalSalary: 612500, employeeCount: 35 },
      { departmentName: '运营部', averageSalary: 18500, totalSalary: 573500, employeeCount: 31 }
    ],
    positionSalary: [
      { position: '工程师', averageSalary: 22500, employeeCount: 38 },
      { position: '设计师', averageSalary: 19500, employeeCount: 15 },
      { position: '产品经理', averageSalary: 23500, employeeCount: 12 },
      { position: '销售代表', averageSalary: 17500, employeeCount: 28 },
      { position: '市场专员', averageSalary: 19500, employeeCount: 18 },
      { position: '人事专员', averageSalary: 16500, employeeCount: 8 },
      { position: '财务专员', averageSalary: 18500, employeeCount: 6 },
      { position: '运营专员', averageSalary: 18500, employeeCount: 25 },
      { position: '其他', averageSalary: 15000, employeeCount: 6 }
    ]
  })

  // 部门选项
  const departmentOptions = [
    { label: '全部部门', value: 'all' },
    { label: '技术部', value: 'tech' },
    { label: '人事部', value: 'hr' },
    { label: '财务部', value: 'finance' },
    { label: '市场部', value: 'marketing' },
    { label: '销售部', value: 'sales' },
    { label: '运营部', value: 'operations' }
  ]

  // 处理日期范围变化
  const handleDateRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
    if (dates && dates[0] && dates[1]) {
      const startDate = dates[0].format('YYYY-MM-DD')
      const endDate = dates[1].format('YYYY-MM-DD')
      setDateRange([startDate, endDate])
      message.success(`统计时间范围已更新: ${startDate} 至 ${endDate}`)
    }
  }

  // 处理部门筛选变化
  const handleDepartmentChange = (value: string) => {
    setDepartmentFilter(value)
    message.success(`已筛选部门: ${departmentOptions.find(opt => opt.value === value)?.label}`)
  }

  return (
    <div>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Title level={3} style={{ margin: 0 }}>
            <BarChartOutlined /> 数据统计
          </Title>
          <Space>
            <RangePicker 
              value={[dayjs(dateRange[0]), dayjs(dateRange[1])]}
              onChange={handleDateRangeChange}
              placeholder={['开始日期', '结束日期']}
            />
            <Select
              value={departmentFilter}
              onChange={handleDepartmentChange}
              options={departmentOptions}
              style={{ width: 150 }}
            />
          </Space>
        </div>

        {/* 统计概览卡片 */}
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={6}>
            <Card>
              <Statistic
                title="员工总数"
                value={employeeStats.totalEmployees}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="在职员工"
                value={employeeStats.activeEmployees}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="休假天数"
                value={attendanceStats.leaveDays}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="平均薪资"
                value={salaryStats.averageSalary}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          items={[
            {
              key: 'employee',
              label: '员工统计',
              children: (
            <EmployeeStatistics 
              stats={employeeStats}
              dateRange={dateRange}
              departmentFilter={departmentFilter}
            />
              ),
            },
            {
              key: 'attendance',
              label: '考勤统计',
              children: (
            <AttendanceStatistics 
              stats={attendanceStats}
              dateRange={dateRange}
              departmentFilter={departmentFilter}
            />
              ),
            },
            {
              key: 'salary',
              label: '薪资统计',
              children: (
            <SalaryStatistics 
              stats={salaryStats}
              dateRange={dateRange}
              departmentFilter={departmentFilter}
            />
              ),
            },
          ]}
        />
      </Card>
    </div>
  )
}

export default StatisticsManagement 