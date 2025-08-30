import React, { useState } from 'react'
import { Table, Button, Space, Modal, Form, Input, Tree, Popconfirm, Tag, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons'
import { usePermission } from '../../../permissions/usePermission'
import PageHeader from '../../../components/PageHeader'

interface Role {
  id: string
  name: string
  code: string
  description: string
  permissions: string[]
  status: 'active' | 'inactive'
  createdAt: string
}

interface Permission {
  key: string
  title: string
  children?: Permission[]
}

const RoleManagement: React.FC = () => {
  const { hasPermission } = usePermission()
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: '系统管理员',
      code: 'admin',
      description: '拥有系统所有权限',
      permissions: ['*'],
      status: 'active',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      name: '部门经理',
      code: 'manager',
      description: '拥有部门管理权限',
      permissions: ['employee:view', 'employee:create', 'employee:edit'],
      status: 'active',
      createdAt: '2024-01-01'
    },
    {
      id: '3',
      name: '普通员工',
      code: 'employee',
      description: '基础操作权限',
      permissions: ['employee:view'],
      status: 'active',
      createdAt: '2024-01-01'
    }
  ])

  const [formVisible, setFormVisible] = useState(false)
  const [permissionModalVisible, setPermissionModalVisible] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [form] = Form.useForm()

  // 权限树数据
  const permissionTree: Permission[] = [
    {
      key: 'dashboard',
      title: '仪表板',
      children: [
        { key: 'dashboard:view', title: '查看仪表板' }
      ]
    },
    {
      key: 'employee',
      title: '员工管理',
      children: [
        { key: 'employee:view', title: '查看员工' },
        { key: 'employee:create', title: '创建员工' },
        { key: 'employee:edit', title: '编辑员工' },
        { key: 'employee:delete', title: '删除员工' }
      ]
    },
    {
      key: 'department',
      title: '部门管理',
      children: [
        { key: 'department:view', title: '查看部门' },
        { key: 'department:create', title: '创建部门' },
        { key: 'department:edit', title: '编辑部门' },
        { key: 'department:delete', title: '删除部门' }
      ]
    },
    {
      key: 'attendance',
      title: '考勤管理',
      children: [
        { key: 'attendance:view', title: '查看考勤' },
        { key: 'attendance:create', title: '创建考勤' },
        { key: 'attendance:edit', title: '编辑考勤' },
        { key: 'attendance:delete', title: '删除考勤' }
      ]
    },
    {
      key: 'document',
      title: '文档管理',
      children: [
        { key: 'document:view', title: '查看文档' },
        { key: 'document:create', title: '创建文档' },
        { key: 'document:edit', title: '编辑文档' },
        { key: 'document:delete', title: '删除文档' }
      ]
    },
    {
      key: 'permission',
      title: '权限管理',
      children: [
        { key: 'permission:view', title: '查看权限' },
        { key: 'permission:create', title: '创建权限' },
        { key: 'permission:edit', title: '编辑权限' },
        { key: 'permission:delete', title: '删除权限' }
      ]
    },
    {
      key: 'performance',
      title: '绩效考核',
      children: [
        { key: 'performance:view', title: '查看绩效' },
        { key: 'performance:create', title: '创建绩效' },
        { key: 'performance:edit', title: '编辑绩效' },
        { key: 'performance:delete', title: '删除绩效' }
      ]
    },
    {
      key: 'notification',
      title: '消息通知',
      children: [
        { key: 'notification:view', title: '查看通知' },
        { key: 'notification:create', title: '创建通知' },
        { key: 'notification:edit', title: '编辑通知' },
        { key: 'notification:delete', title: '删除通知' }
      ]
    }
  ]

  const handleAdd = () => {
    setEditingRole(null)
    form.resetFields()
    setFormVisible(true)
  }

  const handleEdit = (record: Role) => {
    setEditingRole(record)
    form.setFieldsValue(record)
    setFormVisible(true)
  }

  const handleDelete = (id: string) => {
    setRoles(roles.filter(role => role.id !== id))
    message.success('角色删除成功')
  }

  const handleFormSubmit = () => {
    form.validateFields().then(values => {
      if (editingRole) {
        setRoles(roles.map(role => 
          role.id === editingRole.id ? { ...role, ...values } : role
        ))
        message.success('角色更新成功')
      } else {
        const newRole: Role = {
          id: Date.now().toString(),
          ...values,
          status: 'active',
          createdAt: new Date().toISOString().split('T')[0]
        }
        setRoles([...roles, newRole])
        message.success('角色创建成功')
      }
      setFormVisible(false)
    })
  }

  const handlePermissionConfig = (record: Role) => {
    setEditingRole(record)
    setPermissionModalVisible(true)
  }

  type CheckedInfo = { checked: React.Key[] } | React.Key[]
  const handlePermissionSubmit = (checked: CheckedInfo) => {
    if (!editingRole) return
    
    const raw = Array.isArray(checked) ? checked : checked.checked
    const checkedKeys = raw.map(String)
    setRoles(roles.map(role => 
      role.id === editingRole.id 
        ? { ...role, permissions: checkedKeys }
        : role
    ))
    setPermissionModalVisible(false)
    message.success('权限配置成功')
  }

  const columns = [
    {
      title: '角色名称',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: '角色代码',
      dataIndex: 'code',
      key: 'code'
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt'
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Role) => (
        <Space size="middle">
          {hasPermission('permission:view') && (
            <Button 
              type="link" 
              size="small" 
              icon={<SettingOutlined />}
              onClick={() => handlePermissionConfig(record)}
            >
              权限配置
            </Button>
          )}
          {hasPermission('permission:edit') && (
            <Button 
              type="link" 
              size="small" 
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              编辑
            </Button>
          )}
          {hasPermission('permission:delete') && (
            <Popconfirm
              title="确定要删除这个角色吗？"
              onConfirm={() => handleDelete(record.id)}
              okText="确定"
              cancelText="取消"
            >
              <Button 
                type="link" 
                size="small" 
                danger 
                icon={<DeleteOutlined />}
              >
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      )
    }
  ]

  return (
    <div>
      <PageHeader
        title="角色管理"
        extra={
          hasPermission('permission:create') && (
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              新增角色
            </Button>
          )
        }
      />

      <Table 
        columns={columns} 
        dataSource={roles} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      {/* 角色表单 */}
      <Modal
        title={editingRole ? '编辑角色' : '新增角色'}
        open={formVisible}
        onOk={handleFormSubmit}
        onCancel={() => setFormVisible(false)}
        okText="确定"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="角色名称"
            rules={[{ required: true, message: '请输入角色名称' }]}
          >
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item
            name="code"
            label="角色代码"
            rules={[{ required: true, message: '请输入角色代码' }]}
          >
            <Input placeholder="请输入角色代码" />
          </Form.Item>
          <Form.Item
            name="description"
            label="角色描述"
          >
            <Input.TextArea placeholder="请输入角色描述" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 权限配置 */}
      <Modal
        title="权限配置"
        open={permissionModalVisible}
        onOk={() => setPermissionModalVisible(false)}
        onCancel={() => setPermissionModalVisible(false)}
        width={600}
        footer={null}
      >
        <Tree
          checkable
          treeData={permissionTree}
          checkedKeys={editingRole?.permissions || []}
          onCheck={handlePermissionSubmit}
        />
      </Modal>
    </div>
  )
}

export default RoleManagement 