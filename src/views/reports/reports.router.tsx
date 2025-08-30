/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { BarChartOutlined } from '@ant-design/icons'

const ReportsPage = React.lazy(() => import('./index'))

const reportsRouter: AppRouteObject = {
  path: '/reports',
  element: (
    <Suspense fallback={null}>
      <ReportsPage />
    </Suspense>
  ),
  meta: {
    title: '报表系统',
    icon: <BarChartOutlined />,
    permissions: ['reports:view']
  }
}

export default reportsRouter 