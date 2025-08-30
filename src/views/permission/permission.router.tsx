import React from 'react'
import { AppRouteObject } from '../../router/types'
import PermissionManagementPage from './index'
import { KeyOutlined } from '@ant-design/icons'

const permissionRouter: AppRouteObject = {
  path: '/permission',
  element: <PermissionManagementPage />,
  meta: {
    title: '权限管理',
    icon: <KeyOutlined />,
    permissions: ['permission:view']
  }
}

export default permissionRouter 