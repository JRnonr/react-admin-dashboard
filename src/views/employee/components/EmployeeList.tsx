import React, { useState } from 'react'
import { Table, Button, Space, Tag, Popconfirm, Avatar, App } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons'
import { usePermission } from '../../../permissions/usePermission'

interface Employee {
  id: string
  employeeId: string
  name: string
  gender: 'male' | 'female'
  birthDate: string
  phone: string
  email: string
  departmentId: string
  departmentName?: string
  position: string
  hireDate: string
  status: 'active' | 'inactive' | 'resigned'
  salary: number
  avatar?: string
  address?: string
  emergencyContact?: string
  createdAt: string
  updatedAt: string
}

interface EmployeeListProps {
  employees: Employee[]
  loading?: boolean
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
}

const EmployeeList: React.FC<EmployeeListProps> = ({ 
  employees, 
  onEdit, 
  onDelete 
}) => {
  const { message } = App.useApp()
  const { hasPermission } = usePermission()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'green'
      case 'inactive': return 'orange'
      case 'resigned': return 'red'
      default: return 'default'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '在职'
      case 'inactive': return '离职'
      case 'resigned': return '已辞职'
      default: return status
    }
  }

  const getGenderText = (gender: string) => {
    return gender === 'male' ? '男' : '女'
  }

  const columns = [
    {
      title: '员工信息',
      key: 'employeeInfo',
      width: 200,
      render: (record: Employee) => (
        <Space>
          <Avatar src={record.avatar} size={40}>
            {record.name.charAt(0)}
          </Avatar>
          <div>
            <div style={{ fontWeight: 'bold' }}>{record.name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.employeeId}
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: '基本信息',
      key: 'basicInfo',
      width: 150,
      render: (record: Employee) => (
        <div>
          <div>{getGenderText(record.gender)}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.position}
          </div>
        </div>
      ),
    },
    {
      title: '部门',
      dataIndex: 'departmentName',
      key: 'department',
      width: 120,
    },
    {
      title: '联系方式',
      key: 'contact',
      width: 180,
      render: (record: Employee) => (
        <div>
          <div>{record.phone}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.email}
          </div>
        </div>
      ),
    },
    {
      title: '入职日期',
      dataIndex: 'hireDate',
      key: 'hireDate',
      width: 120,
    },
    {
      title: '薪资',
      dataIndex: 'salary',
      key: 'salary',
      width: 100,
      render: (salary: number) => (
        <span style={{ color: '#1890ff', fontWeight: 'bold' }}>
          ¥{salary.toLocaleString()}
        </span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: unknown, record: Employee) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => message.info('查看详情功能开发中...')}
          >
            查看
          </Button>
          {hasPermission('employee:edit') && (
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            >
              编辑
            </Button>
          )}
          {hasPermission('employee:delete') && (
            <Popconfirm
              title="确定要删除这个员工吗？"
              description="删除后无法恢复，请谨慎操作！"
              onConfirm={() => onDelete(record)}
              okText="确定"
              cancelText="取消"
            >
              <Button
                type="link"
                danger
                icon={<DeleteOutlined />}
              >
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys)
    },
  }

  return (
    <div>
      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={employees}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
        }}
        scroll={{ x: 1200 }}
      />
    </div>
  )
}

export default EmployeeList 