/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { TeamOutlined } from '@ant-design/icons'

const EmployeeManagement = React.lazy(() => import('./index'))

const employeeRoutes: AppRouteObject[] = [
  {
    path: '/employee',
    element: (
      <Suspense fallback={null}>
        <EmployeeManagement />
      </Suspense>
    ),
    meta: {
      title: '员工管理',
      icon: <TeamOutlined />,
      permissions: ['employee:view']
    }
  }
]

export default employeeRoutes 