import React, { useEffect } from 'react'
import { Modal, Form, Input, Select, App } from 'antd'

const { TextArea } = Input

interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
  createdAt: string
  updatedAt: string
}

interface RoleFormProps {
  visible: boolean
  role: Role | null
  onCancel: () => void
  onSubmit: (values: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>) => void
}

const RoleForm: React.FC<RoleFormProps> = ({ visible, role, onCancel, onSubmit }) => {
  const { message } = App.useApp()
  const [form] = Form.useForm()

  const permissionOptions = [
    { label: '仪表盘', value: 'dashboard' },
    { label: '用户管理', value: 'user' },
    { label: '角色管理', value: 'role' },
    { label: '权限管理', value: 'permission' },
    { label: '系统设置', value: 'settings' },
    { label: '数据统计', value: 'stats' },
    { label: '文件管理', value: 'file' },
    { label: '日志查看', value: 'log' },
  ]

  useEffect(() => {
    if (visible) {
      if (role) {
        form.setFieldsValue({
          name: role.name,
          description: role.description,
          permissions: role.permissions,
        })
      } else {
        form.resetFields()
      }
    }
  }, [visible, role, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      onSubmit(values)
      form.resetFields()
    } catch (error) {
      message.error('请检查表单填写是否正确')
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      title={role ? '编辑角色' : '新增角色'}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          permissions: [],
        }}
      >
        <Form.Item
          name="name"
          label="角色名称"
          rules={[
            { required: true, message: '请输入角色名称' },
            { min: 2, max: 20, message: '角色名称长度在 2-20 个字符' },
          ]}
        >
          <Input placeholder="请输入角色名称" />
        </Form.Item>

        <Form.Item
          name="description"
          label="角色描述"
          rules={[
            { required: true, message: '请输入角色描述' },
            { max: 200, message: '角色描述不能超过 200 个字符' },
          ]}
        >
          <TextArea 
            rows={3} 
            placeholder="请输入角色描述"
          />
        </Form.Item>

        <Form.Item
          name="permissions"
          label="权限设置"
          rules={[
            { required: true, message: '请选择权限' },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="请选择权限"
            style={{ width: '100%' }}
            options={permissionOptions}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default RoleForm 