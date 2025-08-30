import React from 'react'
import { createBrowserRouter, Navigate, Outlet, RouteObject } from 'react-router-dom'

// 导入页面组件
import MainLayout from '../components/layout'
import LoginPage from '../auth/LoginPage'
import AuthGuard from '../auth/AuthGuard'
import GestureDemo from '../components/mobile/GestureDemo'

// 路由类型与守卫
import { AppRouteObject } from './types'
import PermissionGuard from './PermissionGuard'
import { appRoutes } from './appRoutes'

import ProfilePage from '../views/profile'

// 仅包装顶层业务路由元素（不递归 children），避免类型冲突
const wrapWithGuard = (routes: AppRouteObject[]): RouteObject[] => {
  return routes.map((r) => {
    const { meta, ...rest } = r
    const guardedElement = meta
      ? (
          <PermissionGuard route={r}>
            {r.element}
          </PermissionGuard>
        )
      : r.element
    return { ...rest, element: guardedElement } as RouteObject
  })
}

// 创建路由配置
const routes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/login" replace />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  // 主应用路由 - 使用响应式布局
  {
    path: '/',
    element: (
      <AuthGuard>
        <MainLayout>
          <Outlet />
        </MainLayout>
      </AuthGuard>
    ),
    children: [
      {
        path: '',
        element: <Navigate to="/dashboard" replace />
      },
      ...wrapWithGuard(appRoutes),
      {
        path: '/profile',
        element: <ProfilePage />
      },
      {
        path: '/gesture-demo',
        element: <GestureDemo />
      }
    ]
  }
]

const router = createBrowserRouter(routes)

export default router
