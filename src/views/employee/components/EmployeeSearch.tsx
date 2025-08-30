import React, { useState } from 'react'
import { Card, Input, Select, Button, Space, Form, App } from 'antd'
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons'

const { Search } = Input
const { Option } = Select

interface DepartmentOption {
  id: string
  name: string
}

interface SearchFormValues {
  searchTerm?: string
  departmentId?: string
  status?: string
}

interface EmployeeSearchProps {
  departments: DepartmentOption[]
  onSearch: (searchTerm: string, departmentId?: string, status?: string) => void
}

const EmployeeSearch: React.FC<EmployeeSearchProps> = ({ departments, onSearch }) => {
  const { message } = App.useApp()
  const [form] = Form.useForm<SearchFormValues>()
  const [loading, setLoading] = useState(false)

  const handleSearch = async (values: SearchFormValues) => {
    setLoading(true)
    try {
      onSearch(
        values.searchTerm || '',
        values.departmentId,
        values.status
      )
    } catch (error) {
      message.error('搜索失败')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    form.resetFields()
    onSearch('', undefined, undefined)
  }

  return (
    <Card style={{ marginBottom: '16px' }}>
      <Form
        form={form}
        layout="inline"
        onFinish={handleSearch}
        style={{ marginBottom: 0 }}
      >
        <Form.Item name="searchTerm" style={{ width: 200 }}>
          <Search
            placeholder="搜索姓名、工号、手机号、邮箱"
            allowClear
            enterButton={<SearchOutlined />}
          />
        </Form.Item>

        <Form.Item name="departmentId" style={{ width: 150 }}>
          <Select placeholder="选择部门" allowClear>
            {departments.map((dept) => (
              <Option key={dept.id} value={dept.id}>
                {dept.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="status" style={{ width: 120 }}>
          <Select placeholder="员工状态" allowClear>
            <Option value="active">在职</Option>
            <Option value="inactive">离职</Option>
            <Option value="resigned">已辞职</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Space>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<SearchOutlined />}
            >
              搜索
            </Button>
            <Button 
              onClick={handleReset}
              icon={<ReloadOutlined />}
            >
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default EmployeeSearch