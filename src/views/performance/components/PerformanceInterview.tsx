import React, { useState } from 'react'
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Card, 
  Typography, 
  Badge
} from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  EyeOutlined, 
  CalendarOutlined,
  UserOutlined
} from '@ant-design/icons'
import { PerformanceInterview as InterviewType } from '../types'

const { Title } = Typography

type BadgeStatus = 'success' | 'processing' | 'default' | 'error' | 'warning'

const PerformanceInterview: React.FC = () => {
  const [interviews] = useState<InterviewType[]>([
    {
      id: '1',
      recordId: '1',
      employeeId: '1',
      employeeName: '张三',
      interviewerId: '2',
      interviewerName: '李经理',
      interviewDate: '2024-03-15',
      interviewType: 'regular',
      content: '本次面谈主要讨论了张三在Q1季度的工作表现，对其技术能力和团队协作给予了肯定。',
      improvementPlan: '建议在项目时间管理方面进一步提升，可以参加相关培训。',
      nextGoals: 'Q2季度重点提升项目管理能力，争取独立负责一个中型项目。',
      status: 'completed',
      createdAt: '2024-03-10',
      updatedAt: '2024-03-15'
    },
    {
      id: '2',
      recordId: '2',
      employeeId: '2',
      employeeName: '李四',
      interviewerId: '1',
      interviewerName: '王总监',
      interviewDate: '2024-03-20',
      interviewType: 'improvement',
      content: '针对李四在Q1季度表现不佳的情况进行了改进面谈。',
      improvementPlan: '制定详细的学习计划，每周汇报学习进度，加强技能培训。',
      nextGoals: 'Q2季度考核分数提升到80分以上，改善工作态度。',
      status: 'scheduled',
      createdAt: '2024-03-18',
      updatedAt: '2024-03-18'
    }
  ])

  const getInterviewTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      regular: '常规面谈',
      improvement: '改进面谈',
      promotion: '晋升面谈'
    }
    return typeMap[type] || type
  }

  const getInterviewTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      regular: 'blue',
      improvement: 'orange',
      promotion: 'green'
    }
    return colorMap[type] || 'default'
  }

  const getStatusColor = (status: string): BadgeStatus => {
    const colorMap: Record<string, BadgeStatus> = {
      scheduled: 'processing',
      completed: 'success',
      cancelled: 'error'
    }
    return colorMap[status] || 'default'
  }

  const getStatusText = (status: string) => {
    const textMap: Record<string, string> = {
      scheduled: '已安排',
      completed: '已完成',
      cancelled: '已取消'
    }
    return textMap[status] || status
  }

  const columns = [
    {
      title: '员工姓名',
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
      title: '面谈类型',
      dataIndex: 'interviewType',
      key: 'interviewType',
      render: (type: string) => (
        <Tag color={getInterviewTypeColor(type)}>
          {getInterviewTypeLabel(type)}
        </Tag>
      )
    },
    {
      title: '面谈人',
      dataIndex: 'interviewerName',
      key: 'interviewerName'
    },
    {
      title: '面谈日期',
      dataIndex: 'interviewDate',
      key: 'interviewDate'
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
      title: '操作',
      key: 'action',
      render: (_: unknown, record: InterviewType) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => {
              Modal.info({
                title: '面谈详情',
                width: 600,
                content: (
                  <div>
                    <p><strong>员工：</strong>{record.employeeName}</p>
                    <p><strong>面谈类型：</strong>{getInterviewTypeLabel(record.interviewType)}</p>
                    <p><strong>面谈人：</strong>{record.interviewerName}</p>
                    <p><strong>面谈日期：</strong>{record.interviewDate}</p>
                    <p><strong>面谈内容：</strong>{record.content}</p>
                    <p><strong>改进计划：</strong>{record.improvementPlan}</p>
                    <p><strong>下阶段目标：</strong>{record.nextGoals}</p>
                  </div>
                )
              })
            }}
          >
            查看
          </Button>
          {record.status === 'scheduled' && (
            <Button
              type="link"
              icon={<EditOutlined />}
            >
              编辑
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
          <CalendarOutlined /> 绩效面谈管理
        </Title>
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            安排面谈
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={interviews}
        rowKey="id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
        }}
      />
    </Card>
  )
}

export default PerformanceInterview 