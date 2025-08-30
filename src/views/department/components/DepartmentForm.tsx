import React, { useEffect } from 'react'
import { Modal, Form, Input, Select, Switch, App } from 'antd'
import { Department, DepartmentFormData } from '../types'

interface DepartmentFormProps {
  visible: boolean
  department: Department | null
  departments: Department[]
  onSubmit: (values: DepartmentFormData) => void
  onCancel: () => void
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({
  visible,
  department,
  departments,
  onSubmit,
  onCancel
}) => {
  const [form] = Form.useForm()
  const { message } = App.useApp()

  useEffect(() => {
    if (visible) {
      if (department) {
        form.setFieldsValue({
          ...department,
          status: department.status === 'active'
        })
      } else {
        form.resetFields()
        form.setFieldsValue({ status: true })
      }
    }
  }, [visible, department, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const formData: DepartmentFormData = {
        ...values,
        code: String(values.code || '').toUpperCase(),
        status: values.status ? 'active' : 'inactive'
      }
      onSubmit(formData)
    } catch (error) {
      message.error('请检查表单信息')
    }
  }

  // 过滤掉当前编辑的部门及其子部门作为父部门选项
  const getParentOptions = () => {
    if (!department) return departments
    
    const excludeIds = new Set([department.id])
    const addChildrenIds = (parentId: string) => {
      departments.forEach(dept => {
        if (dept.parentId === parentId) {
          excludeIds.add(dept.id)
          addChildrenIds(dept.id)
        }
      })
    }
    addChildrenIds(department.id)
    
    return departments.filter(dept => !excludeIds.has(dept.id))
  }

  return (
    <Modal
      title={department ? '编辑部门' : '新增部门'}
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: true }}
      >
        <Form.Item
          name="name"
          label="部门名称"
          rules={[
            { required: true, message: '请输入部门名称' },
            { max: 50, message: '部门名称不能超过50个字符' }
          ]}
        >
          <Input placeholder="请输入部门名称" />
        </Form.Item>

        <Form.Item
          name="code"
          label="部门编码"
          rules={[
            { required: true, message: '请输入部门编码' },
            { pattern: /^[A-Za-z0-9_]+$/, message: '部门编码只能包含字母、数字和下划线' },
            { max: 20, message: '部门编码不能超过20个字符' }
          ]}
        >
          <Input placeholder="请输入部门编码（将自动转为大写）" />
        </Form.Item>

        <Form.Item
          name="parentId"
          label="上级部门"
        >
          <Select
            placeholder="请选择上级部门"
            allowClear
            options={getParentOptions().map(dept => ({
              label: dept.name,
              value: dept.id
            }))}
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="部门描述"
        >
          <Input.TextArea 
            placeholder="请输入部门描述"
            rows={3}
            maxLength={200}
            showCount
          />
        </Form.Item>

        <Form.Item
          name="status"
          label="部门状态"
          valuePropName="checked"
        >
          <Switch 
            checkedChildren="启用" 
            unCheckedChildren="停用" 
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default DepartmentForm 