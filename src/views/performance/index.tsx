import React, { useState } from 'react'
import { Card, Tabs, Row, Col, Statistic, Table, Button, Space, Tag, Modal, message, Badge, Popconfirm } from 'antd'
import { 
  TrophyOutlined, 
  UserOutlined, 
  CheckCircleOutlined,
  ClockCircleOutlined,
  BarChartOutlined,
  PlusOutlined, 
  EditOutlined, 
  EyeOutlined, 
  DeleteOutlined
} from '@ant-design/icons'
import { PerformanceRecord, PerformanceInterview, PerformanceStats } from './types'
import PerformanceForm from './components/PerformanceForm'
import { usePermission } from '../../permissions/usePermission'
import PageHeader from '../../components/PageHeader'

type BadgeStatus = 'success' | 'processing' | 'default' | 'error' | 'warning'

const PerformanceManagement: React.FC = () => {
  const { hasPermission } = usePermission()
  const [activeTab, setActiveTab] = useState('records')

  // 考核记录数据
  const [records, setRecords] = useState<PerformanceRecord[]>([
    {
      id: '1',
      employeeId: '1',
      employeeName: '张三',
      departmentId: '1',
      departmentName: '技术部',
      templateId: '1',
      templateName: '技术岗位考核模板',
      period: '2024-Q1',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      status: 'completed',
      selfScore: 85,
      managerScore: 88,
      finalScore: 87,
      level: 'B',
      selfEvaluation: '本季度工作认真负责，按时完成各项任务，在团队协作方面表现良好。',
      managerEvaluation: '工作态度积极，技术能力突出，建议继续保持。',
      indicators: [
        {
          indicatorId: '1',
          indicatorName: '工作质量',
          weight: 30,
          selfScore: 85,
          managerScore: 88,
          finalScore: 87,
          selfComment: '代码质量良好，bug率较低',
          managerComment: '代码规范，质量较高'
        }
      ],
      submittedAt: '2024-03-25',
      reviewedAt: '2024-03-30',
      reviewerId: '2',
      reviewerName: '李经理',
      createdAt: '2024-01-01',
      updatedAt: '2024-03-30'
    },
    {
      id: '2',
      employeeId: '2',
      employeeName: '李四',
      departmentId: '1',
      departmentName: '技术部',
      templateId: '1',
      templateName: '技术岗位考核模板',
      period: '2024-Q1',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      status: 'reviewing',
      selfScore: 78,
      managerScore: 0,
      finalScore: 0,
      level: 'C',
      selfEvaluation: '本季度工作基本完成，但在某些方面还有提升空间。',
      managerEvaluation: '',
      indicators: [
        {
          indicatorId: '1',
          indicatorName: '工作质量',
          weight: 30,
          selfScore: 78,
          managerScore: 0,
          finalScore: 0,
          selfComment: '工作质量一般，需要改进',
          managerComment: ''
        }
      ],
      submittedAt: '2024-03-28',
      createdAt: '2024-01-01',
      updatedAt: '2024-03-28'
    }
  ])


  // 绩效面谈数据
  const [interviews] = useState<PerformanceInterview[]>([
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
    }
  ])

  // 统计数据
  const stats: PerformanceStats = {
    totalRecords: 156,
    completedRecords: 142,
    pendingRecords: 14,
    averageScore: 85.6,
    scoreDistribution: {
      A: 25,
      B: 68,
      C: 45,
      D: 12,
      E: 6
    },
    topPerformers: [
      { employeeName: '张三', score: 95, level: 'A' },
      { employeeName: '李四', score: 92, level: 'A' },
      { employeeName: '王五', score: 89, level: 'B' }
    ],
    departmentStats: [
      { departmentName: '技术部', averageScore: 87.2, recordCount: 45 },
      { departmentName: '产品部', averageScore: 84.5, recordCount: 32 },
      { departmentName: '运营部', averageScore: 82.8, recordCount: 28 }
    ]
  }

  const [isFormVisible, setIsFormVisible] = useState(false)
  const [editingRecord, setEditingRecord] = useState<PerformanceRecord | null>(null)

  // 考核记录相关函数
  const getStatusColor = (status: string): BadgeStatus => {
    const colorMap: Record<string, BadgeStatus> = {
      draft: 'default',
      submitted: 'processing',
      reviewing: 'warning',
      completed: 'success',
      cancelled: 'error'
    }
    return colorMap[status] || 'default'
  }

  const getStatusText = (status: string) => {
    const textMap: Record<string, string> = {
      draft: '草稿',
      submitted: '已提交',
      reviewing: '审核中',
      completed: '已完成',
      cancelled: '已取消'
    }
    return textMap[status] || status
  }

  const getLevelColor = (level: string) => {
    const colorMap: Record<string, string> = {
      A: 'green',
      B: 'blue',
      C: 'orange',
      D: 'red',
      E: 'red'
    }
    return colorMap[level] || 'default'
  }

  const handleAddRecord = () => {
    setEditingRecord(null)
    setIsFormVisible(true)
  }

  const handleEditRecord = (record: PerformanceRecord) => {
    setEditingRecord(record)
    setIsFormVisible(true)
  }

  const handleSubmitRecord = (values: Partial<Omit<PerformanceRecord, 'id' | 'createdAt' | 'updatedAt'>>) => {
    if (editingRecord) {
      setRecords(prev => prev.map(record => 
        record.id === editingRecord.id 
          ? { ...record, ...values, updatedAt: new Date().toISOString() }
          : record
      ))
      message.success('考核记录更新成功')
    } else {
      const { id: _id, createdAt: _ca, updatedAt: _ua, ...restValues } = (values as Record<string, unknown>)
      void _id; void _ca; void _ua;
      const newRecord: PerformanceRecord = {
        id: Date.now().toString(),
        ...(restValues as Omit<PerformanceRecord, 'id' | 'createdAt' | 'updatedAt'>),
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      setRecords(prev => [...prev, newRecord])
      message.success('考核记录创建成功')
    }
    setIsFormVisible(false)
    setEditingRecord(null)
  }

  // 考核记录表格列
  const recordColumns = [
    {
      title: '员工姓名',
      dataIndex: 'employeeName',
      key: 'employeeName',
      render: (text: string) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <TrophyOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          {text}
        </div>
      )
    },
    {
      title: '部门',
      dataIndex: 'departmentName',
      key: 'departmentName'
    },
    {
      title: '考核周期',
      dataIndex: 'period',
      key: 'period'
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
      title: '最终分数',
      dataIndex: 'finalScore',
      key: 'finalScore',
      render: (score: number) => score || '-'
    },
    {
      title: '绩效等级',
      dataIndex: 'level',
      key: 'level',
      render: (level: string) => (
        <Tag color={getLevelColor(level)}>{level}</Tag>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: PerformanceRecord) => (
        (() => { void record })(),
        <Space>
          {hasPermission('performance:view') && (
            <Button
              type="link"
              icon={<EyeOutlined />}
              onClick={() => {
                Modal.info({
                  title: '考核详情',
                  width: 600,
                  content: (
                    <div>
                      <p><strong>员工：</strong>{record.employeeName}</p>
                      <p><strong>部门：</strong>{record.departmentName}</p>
                      <p><strong>考核周期：</strong>{record.period}</p>
                      <p><strong>自评分数：</strong>{record.selfScore}</p>
                      <p><strong>最终分数：</strong>{record.finalScore}</p>
                      <p><strong>绩效等级：</strong>{record.level}</p>
                      <p><strong>自评：</strong>{record.selfEvaluation}</p>
                      {record.managerEvaluation && (
                        <p><strong>经理评价：</strong>{record.managerEvaluation}</p>
                      )}
                    </div>
                  )
                })
              }}
            >
              查看
            </Button>
          )}
          {hasPermission('performance:edit') && (
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => handleEditRecord(record)}
            >
              编辑
            </Button>
          )}
          {hasPermission('performance:delete') && (
            <Popconfirm
              title="确定要删除这条记录吗？"
              onConfirm={() => setRecords(prev => prev.filter(r => r.id !== record.id))}
              okText="确定"
              cancelText="取消"
            >
              <Button type="link" icon={<DeleteOutlined />} danger>删除</Button>
            </Popconfirm>
          )}
        </Space>
      )
    }
  ]


  // 绩效面谈表格列
  const interviewColumns = [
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
        <Tag color={type === 'regular' ? 'blue' : type === 'improvement' ? 'orange' : 'green'}>
          {type === 'regular' ? '常规面谈' : type === 'improvement' ? '改进面谈' : '晋升面谈'}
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
          status={status === 'completed' ? 'success' : status === 'scheduled' ? 'processing' : 'error'} 
          text={status === 'completed' ? '已完成' : status === 'scheduled' ? '已安排' : '已取消'} 
        />
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: PerformanceInterview) => (
        (() => { void record })(),
        <Space>
          <Button type="link" icon={<EyeOutlined />}>查看</Button>
        </Space>
      )
    }
  ]

  // 统计总量如需使用可在此计算： const total = Object.values(stats.scoreDistribution).reduce((a, b) => a + b, 0)

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader title="绩效管理" />

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="考核记录" value={stats.totalRecords} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已完成" value={stats.completedRecords} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="待处理" value={stats.pendingRecords} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="平均分" value={stats.averageScore} prefix={<BarChartOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'records',
              label: '考核记录',
              children: (
                <div>
                  <div style={{ marginBottom: 16 }}>
                    {hasPermission('performance:create') && (
                      <Button type="primary" icon={<PlusOutlined />} onClick={handleAddRecord}>
                        新建考核
                      </Button>
                    )}
                  </div>

                  <Table
                    columns={recordColumns}
                    dataSource={records}
                    rowKey="id"
                    pagination={{
                      showSizeChanger: true,
                      showQuickJumper: true,
                      showTotal: (total) => `共 ${total} 条记录`
                    }}
                  />

                  <PerformanceForm
                    visible={isFormVisible}
                    record={editingRecord}
                    onSubmit={handleSubmitRecord}
                    onCancel={() => setIsFormVisible(false)}
                  />
                </div>
              )
            },

            {
              key: 'interviews',
              label: '绩效面谈',
              children: (
                <Table
                  columns={interviewColumns}
                  dataSource={interviews}
                  rowKey="id"
                  pagination={{
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total) => `共 ${total} 条记录`
                  }}
                />
              )
            }
          ]}
        />
      </Card>
    </div>
  )
}

export default PerformanceManagement 