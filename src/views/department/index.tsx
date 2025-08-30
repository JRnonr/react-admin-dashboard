import React, { useState, useEffect, useCallback } from 'react'
import { App, Card, Button, Space, Row, Col, Statistic, Tabs, Tag, Table } from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  TeamOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined, 
  TableOutlined, 
  ClusterOutlined, 
  BankOutlined 
} from '@ant-design/icons'
import { usePermission } from '../../permissions/usePermission'
import DepartmentForm from './components/DepartmentForm'
import { Department } from './types'
import { get, post, put, del } from '../../api/request'
import PageHeader from '../../components/PageHeader'

const DepartmentManagement: React.FC = () => {
  const { message: antMessage } = App.useApp()
  const { hasPermission } = usePermission()
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(false)
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null)

  // 获取部门列表
  const fetchDepartments = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await get<Department[]>('/departments')
      setDepartments(data || [])
    } catch (error) {
      antMessage.error('获取部门列表失败')
    } finally {
      setLoading(false)
    }
  }, [antMessage])

  // 初始化数据
  useEffect(() => {
    fetchDepartments()
  }, [fetchDepartments])

  const handleAddDepartment = () => {
    if (!hasPermission('department:create')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingDepartment(null)
    setIsFormVisible(true)
  }

  const handleEditDepartment = (department: Department) => {
    if (!hasPermission('department:edit')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingDepartment(department)
    setIsFormVisible(true)
  }

  const handleDeleteDepartment = async (department: Department) => {
    if (!hasPermission('department:delete')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    
    try {
      await del(`/departments/${department.id}`)
      // 乐观更新本地列表
      setDepartments(prev => prev.filter(d => d.id !== department.id))
      antMessage.success('删除成功')
      // 兜底再拉取一次，保证一致性
      fetchDepartments()
    } catch (error) {
      antMessage.error('删除失败')
    }
  }

  const handleFormSubmit = async (departmentData: { name: string; code: string; parentId?: string; managerId?: string; description?: string; status: 'active' | 'inactive' }) => {
    try {
      const timestamp = new Date().toISOString()
      if (editingDepartment) {
        await put(`/departments/${editingDepartment.id}`, { ...departmentData, updatedAt: timestamp })
        // 本地更新对应项
        setDepartments(prev => prev.map(d => d.id === editingDepartment.id ? { ...d, ...departmentData, updatedAt: timestamp } as Department : d))
        antMessage.success('更新成功')
      } else {
        const { data: created } = await post<Department>('/departments', { ...departmentData, createdAt: timestamp, updatedAt: timestamp })
        // 将新项插入到列表顶部（若后端未返回对象，则回退使用提交数据生成一个本地项）
        const newItem: Department = created ?? ({
          id: String(Date.now()),
          name: departmentData.name,
          code: departmentData.code,
          parentId: departmentData.parentId,
          managerId: departmentData.managerId,
          description: departmentData.description,
          status: departmentData.status,
          createdAt: timestamp,
          updatedAt: timestamp
        } as Department)
        setDepartments(prev => [newItem, ...prev])
        antMessage.success('添加成功')
      }
      setIsFormVisible(false)
      // 兜底再拉取一次，保证与服务端一致
      fetchDepartments()
    } catch (error) {
      antMessage.error(editingDepartment ? '更新失败' : '添加失败')
    }
  }

  // 表格列配置
  const baseColumns = [
    {
      title: '部门名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: '部门代码',
      dataIndex: 'code',
      key: 'code',
      width: 120,
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <span style={{ color: status === 'active' ? '#52c41a' : '#ff4d4f' }}>
          {status === 'active' ? '启用' : '禁用'}
        </span>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: unknown, record: Department) => (
        <Space size="small">
          {hasPermission('department:edit') && (
            <Button
              type="link"
              size="small"
              onClick={() => handleEditDepartment(record)}
            >
              编辑
            </Button>
          )}
          {hasPermission('department:delete') && (
            <Button
              type="link"
              size="small"
              danger
              onClick={() => handleDeleteDepartment(record)}
            >
              删除
            </Button>
          )}
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader
        title="部门管理"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddDepartment}
            disabled={!hasPermission('department:create')}
          >
            添加部门
          </Button>
        }
      />
      <Card>
        <div style={{ marginBottom: '16px' }}>
          <Row gutter={16}>
            <Col span={6}>
              <Statistic
                title="部门总数"
                value={departments.length}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Col>
            <Col span={6}>
              <Statistic
                title="启用部门"
                value={departments.filter(d => d.status === 'active').length}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Col>
            <Col span={6}>
              <Statistic
                title="禁用部门"
                value={departments.filter(d => d.status !== 'active').length}
                prefix={<CloseCircleOutlined />}
                valueStyle={{ color: '#ff4d4f' }}
              />
            </Col>
            <Col span={6}>
              <Statistic
                title="有子部门"
                value={departments.filter(d => Number(d.parentId) > 0).length}
                prefix={<ClusterOutlined />}
                valueStyle={{ color: '#722ed1' }}
              />
            </Col>
          </Row>
        </div>
        
        <Tabs
          defaultActiveKey="table"
          items={[
            {
              key: 'table',
              label: (
                <span>
                  <TableOutlined />
                  表格视图
                </span>
              ),
              children: (
                <Table
                  dataSource={departments}
                  columns={baseColumns}
                  rowKey="id"
                  loading={loading}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
                  }}
                />
              ),
            },
            {
              key: 'tree',
              label: (
                <span>
                  <ClusterOutlined />
                  树形视图
                </span>
              ),
              children: (
                <div style={{ padding: '16px 0' }}>
                  {departments.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                      暂无部门数据
                    </div>
                  ) : (
                    departments.map(dept => (
                      <div key={dept.id} style={{ marginBottom: '12px' }}>
                        <Card
                          size="small"
                          style={{ 
                            marginLeft: dept.parentId ? '32px' : '0',
                            borderLeft: dept.parentId ? '3px solid #1890ff' : 'none'
                          }}
                        >
                          <Row align="middle" justify="space-between">
                            <Col>
                              <Space>
                                <BankOutlined style={{ color: '#1890ff' }} />
                                <span style={{ fontWeight: 'bold' }}>{dept.name}</span>
                                <Tag color="blue">{dept.code}</Tag>
                                <Tag color={dept.status === 'active' ? 'green' : 'red'}>
                                  {dept.status === 'active' ? '启用' : '禁用'}
                                </Tag>
                              </Space>
                            </Col>
                            <Col>
                              <Space>
                                {hasPermission('department:edit') && (
                                  <Button
                                    type="link"
                                    size="small"
                                    icon={<EditOutlined />}
                                    onClick={() => handleEditDepartment(dept)}
                                  >
                                    编辑
                                  </Button>
                                )}
                                {hasPermission('department:delete') && (
                                  <Button
                                    type="link"
                                    size="small"
                                    danger
                                    icon={<DeleteOutlined />}
                                    onClick={() => handleDeleteDepartment(dept)}
                                  >
                                    删除
                                  </Button>
                                )}
                              </Space>
                            </Col>
                          </Row>
                          {dept.description && (
                            <div style={{ marginTop: '8px', color: '#666', fontSize: '12px' }}>
                              {dept.description}
                            </div>
                          )}
                        </Card>
                      </div>
                    ))
                  )}
                </div>
              ),
            },
          ]}
        />
      </Card>

      <DepartmentForm
        visible={isFormVisible}
        department={editingDepartment}
        departments={departments}
        onSubmit={handleFormSubmit}
        onCancel={() => setIsFormVisible(false)}
      />
    </div>
  )
}

export default DepartmentManagement 