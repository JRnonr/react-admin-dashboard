import React, { useState } from 'react'
import { Card, Row, Col, Button, Table, Select, Space, Typography, Modal, message, Input } from 'antd'
import { 
  FileExcelOutlined, 
  FilePdfOutlined, 
  PrinterOutlined
} from '@ant-design/icons'
import { exportToExcel } from '../../utils/importExport'
import useResponsive from '../../hooks/useResponsive'
import PageHeader from '../../components/PageHeader'

const { Text } = Typography
const { Option } = Select

interface ReportData {
  key: string
  employeeName: string
  department: string
  position: string
  attendanceRate: number
  workHours: number
  overtimeHours: number
  leaveDays: number
  performance: string
  periodStart: string
  periodEnd: string
}

const ReportsPage: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([])
  const [employeeKeyword, setEmployeeKeyword] = useState('')
  const { isMobile } = useResponsive()

  // 模拟“统计区间”报表数据（各字段为区间内的汇总/统计值）
  const mockData: ReportData[] = [
    {
      key: '1',
      employeeName: '张三',
      department: '技术部',
      position: '前端工程师',
      attendanceRate: 95.5,
      workHours: 176,
      overtimeHours: 12,
      leaveDays: 2,
      performance: '优秀',
      periodStart: '2025-01-01',
      periodEnd: '2025-01-31'
    },
    {
      key: '2',
      employeeName: '李四',
      department: '产品部',
      position: '产品经理',
      attendanceRate: 92.3,
      workHours: 168,
      overtimeHours: 8,
      leaveDays: 3,
      performance: '良好',
      periodStart: '2025-01-01',
      periodEnd: '2025-01-31'
    },
    {
      key: '3',
      employeeName: '王五',
      department: '运营部',
      position: '运营专员',
      attendanceRate: 88.7,
      workHours: 160,
      overtimeHours: 16,
      leaveDays: 5,
      performance: '合格',
      periodStart: '2025-02-01',
      periodEnd: '2025-02-28'
    },
    {
      key: '4',
      employeeName: '赵六',
      department: '技术部',
      position: '后端工程师',
      attendanceRate: 96.2,
      workHours: 180,
      overtimeHours: 20,
      leaveDays: 1,
      performance: '优秀',
      periodStart: '2025-02-01',
      periodEnd: '2025-02-28'
    },
    {
      key: '5',
      employeeName: '钱七',
      department: '市场部',
      position: '市场专员',
      attendanceRate: 90.1,
      workHours: 172,
      overtimeHours: 10,
      leaveDays: 4,
      performance: '良好',
      periodStart: '2025-03-01',
      periodEnd: '2025-03-31'
    }
  ]

  const departments = [
    '技术部', '产品部', '运营部', '市场部', '人事部', '财务部'
  ]

  // 根据部门、姓名筛选（姓名模糊匹配，不区分大小写）
  const filteredData = mockData.filter((item) => {
    const byDept = selectedDepartments.length === 0 || selectedDepartments.includes(item.department)
    const kw = employeeKeyword.trim().toLowerCase()
    const byName = kw === '' || item.employeeName.toLowerCase().includes(kw)
    return byDept && byName
  })

  const columns = [
    {
      title: '员工姓名',
      dataIndex: 'employeeName',
      key: 'employeeName',
    },
    {
      title: '部门',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: '职位',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: '出勤率(%)',
      dataIndex: 'attendanceRate',
      key: 'attendanceRate',
      render: (value: number) => `${value}%`
    },
    {
      title: '工作时长(小时)',
      dataIndex: 'workHours',
      key: 'workHours',
    },
    {
      title: '加班时长(小时)',
      dataIndex: 'overtimeHours',
      key: 'overtimeHours',
    },
    {
      title: '请假天数',
      dataIndex: 'leaveDays',
      key: 'leaveDays',
    },
    {
      title: '绩效评级',
      dataIndex: 'performance',
      key: 'performance',
      render: (value: string) => {
        const color = value === '优秀' ? 'green' : value === '良好' ? 'blue' : 'orange'
        return <Text style={{ color }}>{value}</Text>
      }
    }
  ]

  const handleExport = async (format: 'excel' | 'pdf') => {
    setLoading(true)
    try {
      if (format === 'excel') {
        const fileName = `report_${new Date().toISOString().split('T')[0]}`
        await exportToExcel({
          filename: fileName,
          sheetName: '报表数据',
          data: filteredData,
          columns: [
            { key: 'employeeName', title: '员工姓名', width: 15 },
            { key: 'department', title: '部门', width: 12 },
            { key: 'position', title: '职位', width: 15 },
            { key: 'attendanceRate', title: '出勤率(%)', width: 12, formatter: (value) => `${value}%` },
            { key: 'workHours', title: '工作时长(小时)', width: 15 },
            { key: 'overtimeHours', title: '加班时长(小时)', width: 15 },
            { key: 'leaveDays', title: '请假天数', width: 12 },
            { key: 'performance', title: '绩效评级', width: 12 }
          ]
        })
        message.success('Excel报表导出成功')
      } else {
        // 模拟PDF导出
        await new Promise(resolve => setTimeout(resolve, 2000))
        message.success('PDF报表导出成功')
      }
    } catch (error) {
      message.error('报表导出失败')
    } finally {
      setLoading(false)
    }
  }

  const handlePrint = () => {
    Modal.confirm({
      title: '打印确认',
      content: '确定要打印当前报表吗？',
      onOk: () => {
        window.print()
        message.success('打印任务已发送')
      }
    })
  }

  const handleReset = () => {
    setSelectedDepartments([])
    setEmployeeKeyword('')
  }

  const renderReportFilters = () => (
    <Card title="报表筛选" size="small" style={{ marginBottom: '16px' }}>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={12} md={8}>
          <Text strong>部门筛选：</Text>
          <Select
            mode="multiple"
            value={selectedDepartments}
            onChange={setSelectedDepartments}
            style={{ width: '100%', marginTop: '8px' }}
            placeholder="选择部门"
            allowClear
          >
            {departments.map(dept => (
              <Option key={dept} value={dept}>{dept}</Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Text strong>员工姓名：</Text>
          <Input
            allowClear
            value={employeeKeyword}
            onChange={(e) => setEmployeeKeyword(e.target.value)}
            placeholder="输入员工姓名进行筛选"
            style={{ marginTop: '8px' }}
          />
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Button onClick={handleReset} style={{ width: '100%', marginTop: '24px' }}>
            重置筛选
          </Button>
        </Col>
      </Row>
    </Card>
  )

  const renderExportButtons = () => (
    <Card title="报表操作" size="small" style={{ marginBottom: '16px' }}>
      <Space wrap>
        <Button
          type="primary"
          icon={<FileExcelOutlined />}
          onClick={() => handleExport('excel')}
          loading={loading}
        >
          导出Excel
        </Button>
        <Button
          icon={<FilePdfOutlined />}
          onClick={() => handleExport('pdf')}
          loading={loading}
        >
          导出PDF
        </Button>
        <Button
          icon={<PrinterOutlined />}
          onClick={handlePrint}
        >
          打印报表
        </Button>
      </Space>
    </Card>
  )

  const renderReportTable = () => (
    <Card title="报表数据" size="small">
      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{
          pageSize: isMobile ? 10 : 20,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
        }}
        scroll={{ x: isMobile ? 800 : 1200 }}
        size={isMobile ? 'small' : 'middle'}
      />
    </Card>
  )

  return (
    <div style={{ padding: isMobile ? '12px' : '24px' }}>
      <PageHeader title="报表系统" />
      
      {renderReportFilters()}
      {renderExportButtons()}
      {renderReportTable()}
    </div>
  )
}

export default ReportsPage 