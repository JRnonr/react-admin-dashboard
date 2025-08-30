import React from 'react'
import { Tabs } from 'antd'
import { usePermission } from '../../permissions/usePermission'
import RoleManagement from './role'
import UserPermissionManagement from './user-permission'
import PageHeader from '../../components/PageHeader'

const PermissionManagementPage: React.FC = () => {
  const { hasPermission } = usePermission()

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader title="权限管理" />
      <Tabs 
        defaultActiveKey="role" 
        type="card"
        items={
          hasPermission('permission:view') 
            ? [
                {
                  key: 'role',
                  label: '角色管理',
                  children: <RoleManagement />,
                },
                {
                  key: 'user-permission',
                  label: '用户权限',
                  children: <UserPermissionManagement />,
                },
              ]
            : []
        }
      />
    </div>
  )
}

export default PermissionManagementPage 