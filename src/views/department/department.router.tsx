/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { BankOutlined } from '@ant-design/icons'

const DepartmentManagement = React.lazy(() => import('./index'))

const departmentRoutes: AppRouteObject[] = [
  {
    path: '/department',
    element: (
      <Suspense fallback={null}>
        <DepartmentManagement />
      </Suspense>
    ),
    meta: {
      title: '部门管理',
      icon: <BankOutlined />,
      permissions: ['department:view']
    }
  },
]

export default departmentRoutes 