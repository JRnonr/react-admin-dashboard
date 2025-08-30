/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { ClockCircleOutlined } from '@ant-design/icons'

const AttendanceManagement = React.lazy(() => import('./index'))

const attendanceRoutes: AppRouteObject[] = [
  {
    path: '/attendance',
    element: (
      <Suspense fallback={null}>
        <AttendanceManagement />
      </Suspense>
    ),
    meta: {
      title: '考勤管理',
      icon: <ClockCircleOutlined />,
      permissions: ['attendance:view']
    }
  },
]

export default attendanceRoutes 