import React, { useState } from 'react'
import { Table, Button, Space, Modal, Select, message } from 'antd'
import { EditOutlined } from '@ant-design/icons'
import { usePermission } from '../../../permissions/usePermission'
import PageHeader from '../../../components/PageHeader'

const { Option } = Select

interface User {
  id: string
  username: string
  realName: string
  email: string
  department: string
  roles: string[]
}

interface Role {
  id: string
  name: string
  code: string
}

const UserPermissionManagement: React.FC = () => {
  const { hasPermission } = usePermission()
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      username: 'admin',
      realName: '系统管理员',
      email: 'admin@company.com',
      department: '技术部',
      roles: ['admin']
    },
    {
      id: '2',
      username: 'manager',
      realName: '部门经理',
      email: 'manager@company.com',
      department: '产品部',
      roles: ['manager']
    },
    {
      id: '3',
      username: 'user',
      realName: '普通员工',
      email: 'user@company.com',
      department: '技术部',
      roles: ['employee']
    }
  ])

  const [roleList] = useState<Role[]>([
    { id: 'admin', name: '系统管理员', code: 'admin' },
    { id: 'manager', name: '部门经理', code: 'manager' },
    { id: 'employee', name: '普通员工', code: 'employee' }
  ])

  const [editModalVisible, setEditModalVisible] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [selectedRoles, setSelectedRoles] = useState<string[]>([])

  const handleEdit = (record: User) => {
    setEditingUser(record)
    setSelectedRoles(record.roles)
    setEditModalVisible(true)
  }

  const handleRoleSubmit = () => {
    if (!editingUser) return
    
    setUsers(users.map(user => 
      user.id === editingUser.id 
        ? { ...user, roles: selectedRoles }
        : user
    ))
    setEditModalVisible(false)
    message.success('用户角色更新成功')
  }

  const columns = [
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username'
    },
    {
      title: '姓名',
      dataIndex: 'realName',
      key: 'realName'
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: '部门',
      dataIndex: 'department',
      key: 'department'
    },
    {
      title: '当前角色',
      dataIndex: 'roles',
      key: 'roles',
      render: (userRoles: string[]) => (
        <Space>
          {userRoles.map(roleId => {
            const role = roleList.find(r => r.id === roleId)
            return (
              <span key={roleId} style={{ 
                background: '#f0f0f0', 
                padding: '2px 8px', 
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                {role?.name || roleId}
              </span>
            )
          })}
        </Space>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: User) => (
        <Space size="middle">
          {hasPermission('permission:edit') && (
            <Button 
              type="link" 
              size="small" 
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              编辑角色
            </Button>
          )}
        </Space>
      )
    }
  ]

  return (
    <div>
      <PageHeader title="用户权限管理" />

      <Table 
        columns={columns} 
        dataSource={users} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="编辑用户角色"
        open={editModalVisible}
        onOk={handleRoleSubmit}
        onCancel={() => setEditModalVisible(false)}
        okText="确定"
        cancelText="取消"
      >
        <div style={{ marginBottom: '16px' }}>
          <label>用户：{editingUser?.realName}</label>
        </div>
        <div>
          <label>角色：</label>
          <Select
            mode="multiple"
            style={{ width: '100%', marginTop: '8px' }}
            placeholder="请选择角色"
            value={selectedRoles}
            onChange={setSelectedRoles}
          >
            {roleList.map(role => (
              <Option key={role.id} value={role.id}>
                {role.name}
              </Option>
            ))}
          </Select>
        </div>
      </Modal>
    </div>
  )
}

export default UserPermissionManagement 