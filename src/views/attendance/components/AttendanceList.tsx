import React from 'react'
import { Table, Button, Space, Tag } from 'antd'
import { EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { AttendanceRecord } from '../types'

interface AttendanceListProps {
  records: AttendanceRecord[]
  loading?: boolean
  onEdit?: (record: AttendanceRecord) => void
  onDelete?: (record: AttendanceRecord) => void
  hasEditPermission?: boolean
}

const AttendanceList: React.FC<AttendanceListProps> = ({
  records,
  loading = false,
  onEdit,
  onDelete,
  hasEditPermission
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'green'
      case 'late': return 'orange'
      case 'early_leave': return 'blue'
      case 'absent': return 'red'
      case 'leave': return 'purple'
      default: return 'default'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal': return '正常'
      case 'late': return '迟到'
      case 'early_leave': return '早退'
      case 'absent': return '缺勤'
      case 'leave': return '请假'
      default: return '未知'
    }
  }

  const parseMinutes = (hhmm?: string): number | null => {
    if (!hhmm || !/^(\d{2}):(\d{2})$/.test(hhmm)) return null
    const [h, m] = hhmm.split(':').map(Number)
    return h * 60 + m
  }

  const calcWorkHours = (checkIn?: string, checkOut?: string): number | null => {
    const inM = parseMinutes(checkIn)
    const outM = parseMinutes(checkOut)
    if (inM == null || outM == null || outM < inM) return null
    const minutes = outM - inM
    return Math.round((minutes / 60) * 10) / 10
  }

  const formatHours = (val?: number | null): string => {
    return val != null && !Number.isNaN(val) ? `${val}小时` : '-'
  }

  const columns = [
    {
      title: '员工姓名',
      dataIndex: 'employeeName',
      key: 'employeeName',
      render: (name: string) => name || '-'
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      sorter: (a: AttendanceRecord, b: AttendanceRecord) => 
        new Date(a.date).getTime() - new Date(b.date).getTime(),
    },
    {
      title: '签到时间',
      dataIndex: 'checkInTime',
      key: 'checkInTime',
      render: (time: string) => time || '-'
    },
    {
      title: '签退时间',
      dataIndex: 'checkOutTime',
      key: 'checkOutTime',
      render: (time: string) => time || '-'
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      )
    },
    {
      title: '工作时长',
      dataIndex: 'workHours',
      key: 'workHours',
      render: (hours: number, record: AttendanceRecord) => {
        const fallback = calcWorkHours(record.checkInTime, record.checkOutTime)
        return formatHours(hours ?? fallback)
      }
    },
    {
      title: '加班时长',
      dataIndex: 'overtimeHours',
      key: 'overtimeHours',
      render: (hours: number, record: AttendanceRecord) => {
        const computed = calcWorkHours(record.checkInTime, record.checkOutTime)
        const fallback = computed != null ? Math.max(0, Math.round((computed - 8) * 10) / 10) : null
        const value = (hours != null ? hours : fallback)
        return formatHours(value)
      }
    },
    {
      title: '备注',
      dataIndex: 'notes',
      key: 'notes',
      ellipsis: true,
      render: (text: string) => text || '-'
    },
    ...(hasEditPermission ? [{
      title: '操作',
      key: 'action',
      render: (_: AttendanceRecord, record: AttendanceRecord) => (
        <Space size="small">
          <Button 
            type="link" 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => onEdit?.(record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            size="small" 
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete?.(record)}
          >
            删除
          </Button>
        </Space>
      ),
    }] : [])
  ]

  return (
    <Table 
      columns={columns} 
      dataSource={records}
      rowKey="id"
      loading={loading}
      pagination={{
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total) => `共 ${total} 条记录`,
      }}
    />
  )
}

export default AttendanceList 