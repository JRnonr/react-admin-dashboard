/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { BarChartOutlined } from '@ant-design/icons'

const StatisticsManagement = React.lazy(() => import('./index'))

const statisticsRoutes: AppRouteObject[] = [
  {
    path: '/statistics',
    element: (
      <Suspense fallback={null}>
        <StatisticsManagement />
      </Suspense>
    ),
    meta: {
      title: '数据统计',
      icon: <BarChartOutlined />,
      permissions: ['statistics:view']
    }
  },
]

export default statisticsRoutes 