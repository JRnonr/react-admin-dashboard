import React from 'react'
import { RouteObject } from 'react-router-dom'

export type AppRouteMeta = {
  title?: string
  icon?: React.ReactNode
  permissions?: string[]
  roles?: string[]
  hidden?: boolean
}

export type AppRouteObject = RouteObject & {
  meta?: AppRouteMeta
  children?: AppRouteObject[]
} 