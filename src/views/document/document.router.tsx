/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { FileTextOutlined } from '@ant-design/icons'

const DocumentManagement = React.lazy(() => import('./index'))

const documentRoutes: AppRouteObject[] = [
  {
    path: '/document',
    element: (
      <Suspense fallback={null}>
        <DocumentManagement />
      </Suspense>
    ),
    meta: {
      title: '文档管理',
      icon: <FileTextOutlined />,
      permissions: ['document:view']
    }
  },
]

export default documentRoutes 