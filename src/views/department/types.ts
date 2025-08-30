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

export interface DepartmentFormData {
  name: string
  code: string
  parentId?: string
  managerId?: string
  description?: string
  status: 'active' | 'inactive'
} 