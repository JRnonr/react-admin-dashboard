import React, { useEffect } from 'react'
import { Modal, Form, Input, Select, DatePicker, InputNumber, App } from 'antd'
import { Employee, EmployeeFormData, Department } from '../types'
import dayjs from 'dayjs'

const { Option } = Select

interface EmployeeFormProps {
  visible: boolean
  employee: Employee | null
  departments: Department[]
  onCancel: () => void
  onSubmit: (values: EmployeeFormData) => void
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ 
  visible, 
  employee, 
  departments, 
  onCancel, 
  onSubmit 
}) => {
  const { message } = App.useApp()
  const [form] = Form.useForm()

  useEffect(() => {
    if (visible) {
      if (employee) {
        form.setFieldsValue({
          ...employee,
          birthDate: employee.birthDate ? dayjs(employee.birthDate) : undefined,
          hireDate: employee.hireDate ? dayjs(employee.hireDate) : undefined,
        })
      } else {
        form.resetFields()
      }
    }
  }, [visible, employee, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const formData: EmployeeFormData = {
        ...values,
        birthDate: values.birthDate ? values.birthDate.format('YYYY-MM-DD') : '',
        hireDate: values.hireDate ? values.hireDate.format('YYYY-MM-DD') : '',
      }
      onSubmit(formData)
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
      title={employee ? '编辑员工信息' : '新增员工'}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      width={800}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          status: 'active',
          gender: 'male',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            name="employeeId"
            label="工号"
            rules={[
              { required: true, message: '请输入工号' },
              { pattern: /^[A-Z0-9]+$/, message: '工号只能包含大写字母和数字' }
            ]}
          >
            <Input placeholder="请输入工号" />
          </Form.Item>

          <Form.Item
            name="name"
            label="姓名"
            rules={[
              { required: true, message: '请输入姓名' },
              { min: 2, max: 10, message: '姓名长度在 2-10 个字符' }
            ]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>

          <Form.Item
            name="gender"
            label="性别"
            rules={[{ required: true, message: '请选择性别' }]}
          >
            <Select placeholder="请选择性别">
              <Option value="male">男</Option>
              <Option value="female">女</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="birthDate"
            label="出生日期"
            rules={[{ required: true, message: '请选择出生日期' }]}
          >
            <DatePicker 
              placeholder="请选择出生日期" 
              style={{ width: '100%' }}
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label="手机号"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
            ]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入正确的邮箱格式' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            name="departmentId"
            label="部门"
            rules={[{ required: true, message: '请选择部门' }]}
          >
            <Select placeholder="请选择部门">
              {departments.map(dept => (
                <Option key={dept.id} value={dept.id}>
                  {dept.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="position"
            label="职位"
            rules={[{ required: true, message: '请输入职位' }]}
          >
            <Input placeholder="请输入职位" />
          </Form.Item>

          <Form.Item
            name="hireDate"
            label="入职日期"
            rules={[{ required: true, message: '请选择入职日期' }]}
          >
            <DatePicker 
              placeholder="请选择入职日期" 
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item
            name="salary"
            label="薪资"
            rules={[{ required: true, message: '请输入薪资' }]}
          >
            {(() => {
              const parseCurrency = (value?: string) => {
                if (!value) return 0
                const parsed = value.replace(/¥\s?|,*/g, '')
                return parsed ? Number(parsed) : 0
              }
              return (
                <InputNumber
                  placeholder="请输入薪资"
                  style={{ width: '100%' }}
                  min={0}
                  formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={parseCurrency}
                />
              )
            })()}
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="active">在职</Option>
              <Option value="inactive">离职</Option>
              <Option value="resigned">已辞职</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="emergencyContact"
            label="紧急联系人"
          >
            <Input placeholder="请输入紧急联系人" />
          </Form.Item>
        </div>

        <Form.Item
          name="address"
          label="地址"
        >
          <Input.TextArea 
            rows={3} 
            placeholder="请输入地址"
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default EmployeeForm 