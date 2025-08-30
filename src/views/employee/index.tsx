/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react'
import { App, Card, Button, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { usePermission } from '../../permissions/usePermission'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'
import EmployeeSearch from './components/EmployeeSearch'
import { BatchOperationBar } from '../../components/importExport'
import { Employee, EmployeeFormData, Department as Dept } from './types'
import { get, post, put, del } from '../../api/request'
import PageHeader from '../../components/PageHeader'

const EmployeeManagement: React.FC = () => {
  const { message: antMessage } = App.useApp()
  const { hasPermission } = usePermission()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [departments, setDepartments] = useState<Dept[]>([])
  const [loading, setLoading] = useState(false)
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([])

  // 获取员工列表
  const fetchEmployees = async () => {
    setLoading(true)
    try {
      const { data } = await get<Employee[]>('/employees')
      setEmployees(data || [])
      setFilteredEmployees(data || [])
    } catch (error) {
      antMessage.error('获取员工列表失败')
    } finally {
      setLoading(false)
    }
  }

  // 获取部门列表
  const fetchDepartments = async () => {
    try {
      const { data } = await get<Dept[]>('/departments')
      setDepartments(data || [])
    } catch (error) {
      antMessage.error('获取部门列表失败')
    }
  }

  // 初始化数据
  useEffect(() => {
    fetchEmployees()
    fetchDepartments()
  }, [])

  const handleAddEmployee = () => {
    if (!hasPermission('employee:create')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingEmployee(null)
    setIsFormVisible(true)
  }

  const handleEditEmployee = (employee: Employee) => {
    if (!hasPermission('employee:edit')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingEmployee(employee)
    setIsFormVisible(true)
  }

  const handleDeleteEmployee = async (employee: Employee) => {
    if (!hasPermission('employee:delete')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    
    try {
      await del(`/employees/${employee.id}`)
      antMessage.success('删除成功')
      fetchEmployees() // 重新获取数据
    } catch (error) {
      antMessage.error('删除失败')
    }
  }

  const handleFormSubmit = async (employeeData: EmployeeFormData) => {
    try {
    if (editingEmployee) {
        // 更新员工
        await put(`/employees/${editingEmployee.id}`, employeeData)
        antMessage.success('更新成功')
    } else {
      // 新增员工
        await post('/employees', employeeData)
        antMessage.success('添加成功')
      }
      setIsFormVisible(false)
      fetchEmployees() // 重新获取数据
    } catch (error) {
      antMessage.error(editingEmployee ? '更新失败' : '添加失败')
    }
  }

  const handleSearch = (searchTerm: string, departmentId?: string, status?: string) => {
    let filtered = employees

    if (searchTerm) {
      filtered = filtered.filter(emp => 
        emp.name.includes(searchTerm) || 
        emp.employeeId.includes(searchTerm) ||
        emp.email.includes(searchTerm)
      )
    }

    if (departmentId) {
      filtered = filtered.filter(emp => emp.departmentId === departmentId)
    }

    if (status) {
      filtered = filtered.filter(emp => emp.status === status)
    }

    setFilteredEmployees(filtered)
  }

  const handleExport = () => {
    // 导出功能保持不变
    antMessage.success('导出功能开发中')
  }

  const handleImport = async (importedData: unknown[]) => {
    try {
      // 批量导入员工
      for (const data of importedData) {
        await post('/employees', data as EmployeeFormData)
      }
      antMessage.success(`成功导入 ${importedData.length} 条数据`)
      fetchEmployees() // 重新获取数据
    } catch (error) {
      antMessage.error('导入失败')
    }
  }

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader
        title="员工管理"
        extra={
          <Space>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleAddEmployee}
              disabled={!hasPermission('employee:create')}
            >
              添加员工
            </Button>
            <BatchOperationBar
              onExport={handleExport}
              onImport={handleImport}
              importConfig={{
                requiredFields: ['name', 'email', 'departmentId'],
                fieldMapping: {
                  name: '姓名',
                  email: '邮箱',
                  departmentId: '部门ID'
                }
              }}
              variant="inline"
              showCount={false}
            />
          </Space>
        }
      />

      <Card>
        <EmployeeSearch 
          departments={departments}
          onSearch={handleSearch}
        />
        
        <EmployeeList 
          employees={filteredEmployees}
          loading={loading}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
        />
      </Card>

      <EmployeeForm
        visible={isFormVisible}
        employee={editingEmployee}
        departments={departments}
        onSubmit={handleFormSubmit}
        onCancel={() => setIsFormVisible(false)}
      />
    </div>
  )
}

export default EmployeeManagement 