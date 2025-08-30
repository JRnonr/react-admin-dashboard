import React from 'react'
import { Outlet } from 'react-router-dom'
import { AppRouteObject } from '../../router/types'
import Dashboard from './index'
import { DashboardOutlined } from '@ant-design/icons'

const dashboardRouter: AppRouteObject = {
  path: '/dashboard',
  element: <Outlet />,
  meta: {
    title: '仪表盘',
    icon: <DashboardOutlined />,
    permissions: ['dashboard:view']
  },
  children: [
    {
      path: '',
      element: <Dashboard />,
    }
  ]
}

export default dashboardRouter 