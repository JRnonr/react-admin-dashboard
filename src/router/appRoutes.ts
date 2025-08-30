import { AppRouteObject } from './types'

import dashboardRouter from '../views/dashboard/dashboard.router'
import employeeRoutes from '../views/employee/employee.router'
import departmentRoutes from '../views/department/department.router'
import attendanceRoutes from '../views/attendance/attendance.router'
import documentRoutes from '../views/document/document.router'
import notificationRouter from '../views/notification/notification.router'
import statisticsRoutes from '../views/statistics/statistics.router'
import permissionRouter from '../views/permission/permission.router'
import performanceRouter from '../views/performance/performance.router'
import reportsRouter from '../views/reports/reports.router'
import aiAssistantRouter from '../views/ai-assistant/ai-assistant.router.tsx'
// 将所有业务模块的路由集中在一起，便于菜单派生与统一管理
export const appRoutes: AppRouteObject[] = [
  dashboardRouter,
  ...employeeRoutes,
  ...departmentRoutes,
  ...attendanceRoutes,
  ...documentRoutes,
  notificationRouter,
  ...statisticsRoutes,
  permissionRouter,
  performanceRouter,
  reportsRouter,
  aiAssistantRouter,
] 