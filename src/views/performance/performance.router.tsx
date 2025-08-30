/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { TrophyOutlined } from '@ant-design/icons'

const PerformanceManagement = React.lazy(() => import('./index'))

const performanceRouter: AppRouteObject = {
  path: '/performance',
  element: (
    <Suspense fallback={null}>
      <PerformanceManagement />
    </Suspense>
  ),
  meta: {
    title: '绩效管理',
    icon: <TrophyOutlined />,
    permissions: ['performance:view']
  }
}

export default performanceRouter 