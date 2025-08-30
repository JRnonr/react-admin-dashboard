/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { BellOutlined } from '@ant-design/icons'
import { AppRouteObject } from '../../router/types'

const NotificationManagement = React.lazy(() => import('./index'))

const notificationRouter: AppRouteObject = {
  path: '/notification',
  element: (
    <Suspense fallback={null}>
      <NotificationManagement />
    </Suspense>
  ),
  meta: {
    title: '消息通知',
    icon: <BellOutlined />,
    permissions: ['notification:view'],
    hidden: true
  }
}

export default notificationRouter 