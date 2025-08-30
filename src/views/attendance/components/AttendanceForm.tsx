import React, { useEffect } from 'react'
import { Modal, Form, DatePicker, TimePicker, Select, Input, App } from 'antd'
import { AttendanceRecord, AttendanceFormData } from '../types'
import dayjs from 'dayjs'

interface AttendanceFormProps {
  visible: boolean
  record: AttendanceRecord | null
  onSubmit: (values: AttendanceFormData) => void
  onCancel: () => void
}

const AttendanceForm: React.FC<AttendanceFormProps> = ({
  visible,
  record,
  onSubmit,
  onCancel
}) => {
  const [form] = Form.useForm()
  const { message } = App.useApp()

  useEffect(() => {
    if (visible) {
      if (record) {
        form.setFieldsValue({
          ...record,
          date: dayjs(record.date),
          checkInTime: record.checkInTime ? dayjs(record.checkInTime, 'HH:mm') : undefined,
          checkOutTime: record.checkOutTime ? dayjs(record.checkOutTime, 'HH:mm') : undefined,
        })
      } else {
        form.resetFields()
        form.setFieldsValue({ 
          date: dayjs(),
          status: 'normal'
        })
      }
    }
  }, [visible, record, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const formData: AttendanceFormData = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
        checkInTime: values.checkInTime ? values.checkInTime.format('HH:mm') : undefined,
        checkOutTime: values.checkOutTime ? values.checkOutTime.format('HH:mm') : undefined,
      }
      onSubmit(formData)
    } catch (error) {
      message.error('请检查表单信息')
    }
  }

  return (
    <Modal
      title={record ? '编辑考勤记录' : '新增考勤记录'}
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: 'normal' }}
      >
        <Form.Item
          name="date"
          label="日期"
          rules={[{ required: true, message: '请选择日期' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="checkInTime"
          label="签到时间"
        >
          <TimePicker format="HH:mm" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="checkOutTime"
          label="签退时间"
        >
          <TimePicker format="HH:mm" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="status"
          label="考勤状态"
          rules={[{ required: true, message: '请选择考勤状态' }]}
        >
          <Select>
            <Select.Option value="normal">正常</Select.Option>
            <Select.Option value="late">迟到</Select.Option>
            <Select.Option value="early_leave">早退</Select.Option>
            <Select.Option value="absent">缺勤</Select.Option>
            <Select.Option value="leave">请假</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="notes"
          label="备注"
        >
          <Input.TextArea 
            placeholder="请输入备注信息"
            rows={3}
            maxLength={200}
            showCount
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AttendanceForm 