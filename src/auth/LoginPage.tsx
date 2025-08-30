import React, { useState } from 'react'
import { Form, Input, Button, Card, Typography, message, Divider } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/auth'
import { StorageManager, STORAGE_KEYS } from '../utils/storage'

const { Title } = Typography

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  type LoginValues = { username: string; password: string }

  const handleSubmit = async (values: LoginValues) => {
    setLoading(true)
    
    try {
      // 模拟登录验证
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 验证用户名和密码
      let user: ReturnType<typeof useAuthStore.getState>['user']
      
      if (values.username === 'admin' && values.password === 'admin123') {
        user = {
          id: '1',
          username: 'admin',
          realName: '张伟',
          email: 'admin@company.com',
          phone: '13800138001',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin&backgroundColor=b6e3f4',
          role: 'admin',
          department: '技术部',
          position: '系统管理员',
          employeeId: 'EMP001',
          joinDate: '2023-01-15',
          status: 'active',
          lastLogin: '2024-01-25 10:30:00',
          permissions: [
            'dashboard:view',
            'employee:view', 'employee:create', 'employee:edit', 'employee:delete',
            'department:view', 'department:create', 'department:edit', 'department:delete',
            'attendance:view', 'attendance:create', 'attendance:edit', 'attendance:delete',
            'document:view', 'document:create', 'document:edit', 'document:delete',
            'workflow:view', 'workflow:create', 'workflow:edit', 'workflow:delete',
            'permission:view', 'permission:create', 'permission:edit', 'permission:delete',
            'performance:view', 'performance:create', 'performance:edit', 'performance:delete',
            'notification:view', 'notification:create', 'notification:edit', 'notification:delete',
            'ai:view',
            'reports:view'
          ]
        }
      } else if (values.username === 'manager' && values.password === 'manager123') {
        user = {
          id: '2',
          username: 'manager',
          realName: '李娜',
          email: 'manager@company.com',
          phone: '13800138002',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager&backgroundColor=ffdfbf',
          role: 'manager',
          department: '产品部',
          position: '产品经理',
          employeeId: 'EMP002',
          joinDate: '2023-03-20',
          status: 'active',
          lastLogin: '2024-01-25 09:15:00',
          permissions: [
            'dashboard:view',
            'employee:view', 'employee:create', 'employee:edit',
            'department:view',
            'attendance:view', 'attendance:create', 'attendance:edit',
            'document:view', 'document:create', 'document:edit',
            'workflow:view', 'workflow:create', 'workflow:edit',
            'performance:view', 'performance:create', 'performance:edit',
            'notification:view', 'notification:create',
            'ai:view',
            'reports:view'
          ]
        }
      } else if (values.username === 'user' && values.password === 'user123') {
        user = {
          id: '3',
          username: 'user',
          realName: '王小明',
          email: 'user@company.com',
          phone: '13800138003',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user&backgroundColor=d1d4f9',
          role: 'employee',
          department: '技术部',
          position: '前端工程师',
          employeeId: 'EMP003',
          joinDate: '2023-06-10',
          status: 'active',
          lastLogin: '2024-01-25 08:45:00',
          permissions: [
            'dashboard:view',
            'employee:view',        // 只能查看员工
            'department:view',      // 只能查看部门
            'attendance:view',      // 只能查看考勤
            'attendance:create',    // 可以提交考勤记录
            'document:view',        // 只能查看文档
            'workflow:view',        // 只能查看工作流
            'performance:view',     // 只能查看绩效
            'notification:view',    // 只能查看通知
            'reports:view',     // 报表系统
            'ai:view'              // AI智能助手
          ]
        }
      } else {
        throw new Error('用户名或密码错误')
      }

      // 模拟签发 token 与 refreshToken
      const accessToken = `mock-token-${user.username}`
      const refreshToken = `mock-refresh-${user.username}`

      // 写入全局状态与持久化存储（与拦截器一致）
      login(user, accessToken)
      StorageManager.set(STORAGE_KEYS.AUTH_TOKEN, accessToken)
      StorageManager.set(STORAGE_KEYS.AUTH_REFRESH_TOKEN, refreshToken)

      message.success(`欢迎回来，${user.realName}！`)
      navigate('/dashboard')
    } catch (error) {
      message.error('登录失败，请检查用户名和密码')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <Card style={{ width: 450, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title level={2} style={{ margin: 0 }}>
            企业管理系统
          </Title>
          <p style={{ color: '#666', margin: '8px 0 0 0' }}>
            请使用以下测试账号登录
          </p>
        </div>

        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input 
              placeholder="请输入用户名"
              prefix={<UserOutlined />}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password 
              placeholder="请输入密码"
              prefix={<LockOutlined />}
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              style={{ width: '100%' }}
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <Divider>测试账号</Divider>

        <div style={{ 
          background: '#f5f5f5', 
          padding: '16px', 
          borderRadius: '8px',
          fontSize: '13px'
        }}>
          <div style={{ marginBottom: '12px' }}>
            <strong style={{ color: '#1890ff' }}>系统管理员 - 张伟</strong>
            <div style={{ marginTop: '4px', color: '#666' }}>
              用户名：<code>admin</code> | 密码：<code>admin123</code>
            </div>
            <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
              技术部系统管理员，拥有所有权限，可以管理整个系统
            </div>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <strong style={{ color: '#52c41a' }}>产品经理 - 李娜</strong>
            <div style={{ marginTop: '4px', color: '#666' }}>
              用户名：<code>manager</code> | 密码：<code>manager123</code>
            </div>
            <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
              产品部经理，拥有大部分管理权限，但不能管理权限系统
            </div>
          </div>

          <div>
            <strong style={{ color: '#fa8c16' }}>前端工程师 - 王小明</strong>
            <div style={{ marginTop: '4px', color: '#666' }}>
              用户名：<code>user</code> | 密码：<code>user123</code>
            </div>
            <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
              技术部前端工程师，只有查看和基本操作权限
            </div>
          </div>
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '16px',
          fontSize: '12px', 
          color: '#999' 
        }}>
          <p>提示：不同角色登录后会看到不同的菜单和功能</p>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage 