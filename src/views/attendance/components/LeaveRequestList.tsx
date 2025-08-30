import React from 'react'
import { Table, Button, Space, Tag, Modal, message, Card, Typography, Tooltip, Badge, Input } from 'antd'
import { 
  EyeOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined, 
  ClockCircleOutlined,
  CalendarOutlined,
  UserOutlined,
  DeleteOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'
import { LeaveRequest } from '../types'

const { Title, Text } = Typography

type BadgeStatus = 'success' | 'processing' | 'default' | 'error' | 'warning'

interface LeaveRequestListProps {
  requests: LeaveRequest[]
  onEdit?: (request: LeaveRequest) => void
  onDelete?: (request: LeaveRequest) => void | Promise<void>
  onApprove?: (request: LeaveRequest, approved: boolean) => void | Promise<void>
}

const LeaveRequestList: React.FC<LeaveRequestListProps> = ({
  requests: propRequests,
  onEdit,
  onDelete,
  onApprove,
}) => {
  const getLeaveTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      annual: '年假',
      sick: '病假',
      personal: '事假',
      maternity: '产假',
      paternity: '陪产假',
      marriage: '婚假',
      funeral: '丧假',
      other: '其他'
    }
    return typeMap[type] || type
  }

  const getStatusColor = (status: string): BadgeStatus => {
    const colorMap: Record<string, BadgeStatus> = {
      pending: 'processing',
      approved: 'success',
      rejected: 'error',
      cancelled: 'default'
    }
    return colorMap[status] || 'default'
  }

  const getStatusText = (status: string) => {
    const textMap: Record<string, string> = {
      pending: '待审批',
      approved: '已通过',
      rejected: '已拒绝',
      cancelled: '已取消'
    }
    return textMap[status] || status
  }

  const handleApproveClick = (record: LeaveRequest) => {
    Modal.confirm({
      title: '确认审批',
      content: '确定通过这个请假申请吗？',
      okText: '通过',
      cancelText: '取消',
      onOk: async () => {
        if (onApprove) {
          await onApprove(record, true)
        }
        message.success('审批通过')
      }
    })
  }

  const handleRejectClick = (record: LeaveRequest) => {
    Modal.confirm({
      title: '拒绝申请',
      content: (
        <Input.TextArea 
          placeholder="请输入拒绝原因"
          rows={3}
        />
      ),
      okText: '拒绝',
      cancelText: '取消',
      onOk: async () => {
        if (onApprove) {
          await onApprove(record, false)
        }
        message.success('已拒绝申请')
      }
    })
  }

  const handleDeleteClick = (record: LeaveRequest) => {
    if (!onDelete) return
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该请假申请吗？',
      okText: '删除',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        await onDelete(record)
        message.success('删除成功')
      }
    })
  }

  const columns = [
    {
      title: '申请人',
      dataIndex: 'employeeName',
      key: 'employeeName',
      render: (text: string) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <UserOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          {text}
        </div>
      )
    },
    {
      title: '请假类型',
      dataIndex: 'leaveType',
      key: 'leaveType',
      render: (type: string) => (
        <Tag color="blue">{getLeaveTypeLabel(type)}</Tag>
      )
    },
    {
      title: '请假时间',
      key: 'dateRange',
      render: (_: unknown, record: LeaveRequest) => (
        <div>
          <div>{record.startDate} 至 {record.endDate}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.days} 天
          </div>
        </div>
      )
    },
    {
      title: '请假原因',
      dataIndex: 'reason',
      key: 'reason',
      render: (text: string) => (
        <Tooltip title={text}>
          <Text ellipsis style={{ maxWidth: 200 }}>
            {text}
          </Text>
        </Tooltip>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Badge 
          status={getStatusColor(status)} 
          text={getStatusText(status)} 
        />
      )
    },
    {
      title: '申请时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm')
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: LeaveRequest) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => {
              Modal.info({
                title: '请假申请详情',
                width: 600,
                content: (
                  <div>
                    <p><strong>申请人：</strong>{record.employeeName}</p>
                    <p><strong>请假类型：</strong>{getLeaveTypeLabel(record.leaveType)}</p>
                    <p><strong>请假时间：</strong>{record.startDate} 至 {record.endDate} ({record.days}天)</p>
                    <p><strong>请假原因：</strong>{record.reason}</p>
                    {record.approverName && (
                      <p><strong>审批人：</strong>{record.approverName}</p>
                    )}
                  </div>
                )
              })
            }}
          >
            查看
          </Button>
          {record.status === 'pending' && (
            <>
              <Button
                type="link"
                icon={<CheckCircleOutlined />}
                onClick={() => handleApproveClick(record)}
              >
                通过
              </Button>
              <Button
                type="link"
                danger
                icon={<CloseCircleOutlined />}
                onClick={() => handleRejectClick(record)}
              >
                拒绝
              </Button>
            </>
          )}
          {onDelete && (
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteClick(record)}
            >
              删除
            </Button>
          )}
        </Space>
      )
    }
  ]

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4}>
          <CalendarOutlined /> 请假申请管理
        </Title>
        <Space>
          <Button type="primary" icon={<ClockCircleOutlined />} onClick={() => onEdit && onEdit({} as LeaveRequest)}>
            新建申请
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={propRequests}
        rowKey="id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
        }}
        onRow={(record) => ({
          onDoubleClick: () => onEdit && onEdit(record)
        })}
      />
    </Card>
  )
}

export default LeaveRequestList 