export interface Employee {
  id: string
  employeeId: string        // 工号
  name: string             // 姓名
  gender: 'male' | 'female' // 性别
  birthDate: string        // 出生日期
  phone: string            // 手机号
  email: string            // 邮箱
  departmentId: string     // 部门ID
  departmentName?: string  // 部门名称（用于显示）
  position: string         // 职位
  hireDate: string         // 入职日期
  status: 'active' | 'inactive' | 'resigned' // 状态
  salary: number           // 薪资
  avatar?: string          // 头像
  address?: string         // 地址
  emergencyContact?: string // 紧急联系人
  createdAt: string
  updatedAt: string
}

export interface Department {
  id: string
  name: string             // 部门名称
  code: string             // 部门编码
  parentId?: string        // 上级部门ID
  managerId?: string       // 部门负责人ID
  description?: string     // 部门描述
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface EmployeeFormData {
  employeeId: string
  name: string
  gender: 'male' | 'female'
  birthDate: string
  phone: string
  email: string
  departmentId: string
  position: string
  hireDate: string
  status: 'active' | 'inactive' | 'resigned'
  salary: number
  address?: string
  emergencyContact?: string
} 