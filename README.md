# React Admin Dashboard

一个基于 React、TypeScript、Ant Design 的企业管理后台示例，包含常见业务模块与权限控制，配套 json-server 进行本地数据模拟。

## 技术栈

- React 18.3.1
- TypeScript 5.2.2
- Ant Design 5.18.3
- React Router v6.23.1
- Zustand 4.5.2
- Axios 1.11.0
- Recharts 3.1.0
- Vite 5.3.1
- json-server 0.17.4
- Day.js 1.11.13
- ExcelJS 4.4.0
- FileSaver 2.0.5
- lodash-es 4.17.21
- @velvetdesign/ui（自己的 UI 组件库）

## 运行

- 环境要求：Node.js >= 18，npm >= 9
- 安装依赖：
```bash
npm install
```
- 启动：
```bash
# 前端
npm run dev

# 模拟后端
npm run mock

# 前后端同时启动
npm run dev:mock
```

### 测试账号
- 管理员：admin / admin123
- 经理：manager / manager123
- 员工：user / user123

## 项目结构

```
react-admin-dashboard/                             # 项目根目录
├── db.json                                        # 本地模拟数据（json-server 数据源）
├── index.html                                     # Vite 入口 HTML
├── LICENSE                                        # 许可证
├── package.json                                   # 依赖与脚本（含 engines 版本约束）
├── package-lock.json                              # 依赖锁文件
├── vite.config.ts                                 # Vite 配置
├── tsconfig.json                                  # TypeScript 基础配置
├── tsconfig.app.json                              # 应用编译配置
├── tsconfig.node.json                             # Node 侧编译配置
├── public/                                        # 静态资源目录
│   └── vite.svg                                   # 示例图标
└── src/                                           # 源码目录
    ├── api/                                       # API 封装
    │   ├── endpoints.ts                           # 接口地址常量
    │   ├── instance.ts                            # Axios 实例与拦截器（含 Token 刷新）
    │   ├── request.ts                             # 通用请求封装与错误处理
    │   └── types.ts                               # 请求/响应类型定义
    ├── auth/                                      # 认证模块
    │   ├── AuthGuard.tsx                          # 登录态守卫
    │   └── LoginPage.tsx                          # 登录页（内置测试账号）
    ├── components/                                # 通用组件与布局组件
    │   ├── GlobalSearch/                          # 全局搜索
    │   │   ├── index.tsx                          # 组件实现
    │   │   └── styles.module.css                  # 组件样式
    │   ├── importExport/                          # 导入导出
    │   │   ├── BatchOperationBar.tsx              # 批量操作条
    │   │   ├── ImportExportModal.tsx              # 导入导出弹窗
    │   │   └── index.ts                           # 出口聚合
    │   ├── layout/                                # 布局相关
    │   │   ├── DesktopLayout.tsx                  # 桌面端布局
    │   │   ├── MobileLayout.tsx                   # 移动端布局
    │   │   ├── headerbar.tsx                      # 顶部栏
    │   │   ├── sidebar.tsx                        # 侧边栏
    │   │   └── index.tsx                          # 导出聚合
    │   ├── mobile/                                # 移动端增强
    │   │   ├── BottomNavigation.tsx               # 底部导航
    │   │   ├── GestureDemo.tsx                    # 手势示例
    │   │   ├── OfflineIndicator.tsx               # 离线指示
    │   │   ├── SwipeableListItem.tsx              # 滑动列表项
    │   │   └── index.ts                           # 出口聚合
    │   ├── ThemeToggle.tsx                        # 主题切换按钮
    │   └── ThemeToggle.module.css                 # 主题切换样式
    ├── hooks/                                     # 自定义 Hooks
    │   ├── useInfiniteScroll.ts                   # 无限滚动
    │   ├── useOffline.ts                          # 离线状态
    │   ├── usePullToRefresh.ts                    # 下拉刷新
    │   ├── useResponsive.ts                       # 响应式
    │   ├── useSwipeDelete.ts                      # 滑动删除
    │   └── useTheme.ts                            # 主题切换
    ├── index.module.css                           # 全局样式
    ├── main.tsx                                   # 应用入口
    ├── permissions/                               # 按钮级权限
    │   └── usePermission.ts                       # 权限校验 Hook
    ├── router/                                    # 路由与守卫
    │   ├── appRoutes.ts                           # 业务路由集合
    │   ├── index.tsx                              # 路由入口
    │   ├── PermissionGuard.tsx                    # 权限守卫
    │   └── types.ts                               # 路由类型
    ├── store/                                     # 全局状态
    │   ├── auth.ts                                # 认证状态
    │   ├── config.ts                              # 配置/主题状态
    │   ├── notification.ts                        # 通知状态
    │   ├── offline.ts                             # 离线状态
    │   └── preferences.ts                         # 偏好设置
    ├── styles/                                    # 全局样式与变量
    │   └── variables.css                          # CSS 变量与主题
    ├── utils/                                     # 工具函数
    │   ├── importExport.ts                        # 导入导出工具
    │   └── storage.ts                             # 本地存储封装
    ├── views/                                     # 业务页面
    │   ├── ai-assistant/                          # AI 助手
    │   │   ├── ai-assistant.router.tsx            # 路由
    │   │   ├── assistant.ts                       # 助手逻辑
    │   │   ├── index.tsx                          # 页面
    │   │   └── styles.module.css                  # 样式
    │   ├── attendance/                            # 考勤管理
    │   │   ├── attendance.router.tsx              # 路由
    │   │   ├── components/                        # 子组件
    │   │   │   ├── AttendanceForm.tsx             # 表单
    │   │   │   ├── AttendanceList.tsx             # 列表
    │   │   │   ├── AttendanceStats.tsx            # 统计卡片
    │   │   │   ├── LeaveRequestForm.tsx           # 请假表单
    │   │   │   └── LeaveRequestList.tsx           # 请假列表
    │   │   └── index.tsx                          # 页面
    │   ├── dashboard/                             # 仪表盘
    │   │   ├── Charts.tsx                         # 图表
    │   │   ├── dashboard.router.tsx               # 路由
    │   │   └── index.tsx                          # 页面
    │   ├── department/                            # 部门管理
    │   │   ├── components/
    │   │   │   └── DepartmentForm.tsx             # 部门表单
    │   │   ├── department.router.tsx              # 路由
    │   │   ├── index.tsx                          # 页面
    │   │   └── types.ts                           # 类型
    │   ├── document/                              # 文档管理
    │   │   ├── components/
    │   │   │   ├── DocumentList.tsx               # 文档列表
    │   │   │   └── DocumentUpload.tsx             # 上传
    │   │   ├── document.router.tsx                # 路由
    │   │   ├── index.tsx                          # 页面
    │   │   └── types.ts                           # 类型
    │   ├── employee/                              # 员工管理
    │   │   ├── components/
    │   │   │   ├── EmployeeForm.tsx               # 表单
    │   │   │   ├── EmployeeList.tsx               # 列表
    │   │   │   └── EmployeeSearch.tsx             # 搜索
    │   │   ├── employee.router.tsx                # 路由
    │   │   ├── index.tsx                          # 页面
    │   │   └── types.ts                           # 类型
    │   ├── notification/                          # 通知中心
    │   │   ├── components/
    │   │   │   ├── NotificationList.tsx           # 列表
    │   │   │   ├── NotificationSettings.tsx       # 设置
    │   │   │   └── NotificationStats.tsx          # 统计
    │   │   ├── index.tsx                          # 页面
    │   │   ├── notification.router.tsx            # 路由
    │   │   └── types.ts                           # 类型
    │   ├── performance/                           # 绩效管理
    │   │   ├── components/
    │   │   │   ├── PerformanceForm.tsx            # 表单
    │   │   │   ├── PerformanceInterview.tsx       # 面谈
    │   │   │   └── PerformanceStats.tsx           # 统计
    │   │   ├── index.tsx                          # 页面
    │   │   ├── performance.router.tsx             # 路由
    │   │   └── types.ts                           # 类型
    │   ├── permission/                            # 权限管理
    │   │   ├── index.tsx                          # 页面
    │   │   ├── permission.router.tsx              # 路由
    │   │   ├── role/                               # 角色管理
    │   │   │   ├── components/
    │   │   │   │   ├── RoleForm.tsx               # 角色表单
    │   │   │   │   └── RoleList.tsx               # 角色列表
    │   │   │   └── index.tsx                      # 模块入口
    │   │   └── user-permission/                   # 用户权限
    │   │       └── index.tsx                      # 页面
    │   ├── profile/                               # 个人资料
    │   │   └── index.tsx                          # 页面
    │   ├── reports/                               # 报表
    │   │   ├── index.tsx                          # 页面
    │   │   └── reports.router.tsx                 # 路由
    │   ├── statistics/                            # 统计分析
    │   │   ├── components/
    │   │   │   ├── AttendanceStatistics.tsx       # 考勤统计
    │   │   │   ├── EmployeeStatistics.tsx         # 员工统计
    │   │   │   └── SalaryStatistics.tsx           # 薪资统计
    │   │   ├── index.tsx                          # 页面
    │   │   ├── statistics.router.tsx              # 路由
    │   │   └── types.ts                           # 类型
    └── vite-env.d.ts                              # Vite 类型声明
```

## 项目实现功能

- 认证与权限：登录、路由守卫、角色与按钮级权限、基于路由 meta 的权限控制
- 布局与导航：桌面/移动端布局、侧边栏、顶部栏、底部导航
- 员工与部门：员工增删改查、部门层级管理
- 考勤与请假：考勤记录、请假申请与审批
- 文档管理：上传与列表
- 绩效管理：评估与面谈记录
- 通知中心：列表、设置、未读数量同步
- 统计与报表：图表展示、数据导出
- 全局搜索与批量导入导出（支持 Excel 导入/导出）
- 主题切换与基础样式（CSS 变量 + CSS Modules）
- AI 助手：`/ai-assistant` 智能问答与操作建议
- 个人资料：`/profile` 资料查看与编辑
- 移动端优化：滑动删除、下拉刷新、离线提示、手势示例 `/gesture-demo`
- API 层增强：自动携带 Token、401 单例刷新与请求重放、GET 自动防缓存、业务错误统一提示、网络失败自动重试