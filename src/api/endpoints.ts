// 认证相关API
export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  PROFILE: '/auth/profile',
  CHANGE_PASSWORD: '/auth/change-password',
} as const

// 用户管理API
export const USER_ENDPOINTS = {
  LIST: '/users',
  DETAIL: (id: string) => `/users/${id}`,
  CREATE: '/users',
  UPDATE: (id: string) => `/users/${id}`,
  DELETE: (id: string) => `/users/${id}`,
  BATCH_DELETE: '/users/batch-delete',
} as const

// 角色管理API
export const ROLE_ENDPOINTS = {
  LIST: '/roles',
  DETAIL: (id: string) => `/roles/${id}`,
  CREATE: '/roles',
  UPDATE: (id: string) => `/roles/${id}`,
  DELETE: (id: string) => `/roles/${id}`,
  PERMISSIONS: (id: string) => `/roles/${id}/permissions`,
} as const

// 权限管理API
export const PERMISSION_ENDPOINTS = {
  LIST: '/permissions',
  TREE: '/permissions/tree',
  ASSIGN: '/permissions/assign',
} as const

// 系统配置API
export const SYSTEM_ENDPOINTS = {
  CONFIG: '/system/config',
  LOGS: '/system/logs',
  STATS: '/system/stats',
} as const

// 文件上传API
export const UPLOAD_ENDPOINTS = {
  FILE: '/upload/file',
  IMAGE: '/upload/image',
  AVATAR: '/upload/avatar',
} as const

// 数据统计API
export const STATS_ENDPOINTS = {
  DASHBOARD: '/stats/dashboard',
  USER_GROWTH: '/stats/user-growth',
  SYSTEM_USAGE: '/stats/system-usage',
} as const 