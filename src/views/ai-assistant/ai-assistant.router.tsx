/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react'
import { AppRouteObject } from '../../router/types'
import { RobotOutlined } from '@ant-design/icons'

const AIAssistant = React.lazy(() => import('./index'))

const aiAssistantRouter: AppRouteObject = {
  path: '/ai-assistant',
  element: (
    <Suspense fallback={null}>
      <AIAssistant />
    </Suspense>
  ),
  meta: {
    title: 'AI 助手',
    icon: <RobotOutlined />,
    permissions: ['ai:view']
  }
}

export default aiAssistantRouter 