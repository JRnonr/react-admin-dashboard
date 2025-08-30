import React, { useState } from 'react'
import { Modal, Form, Input, Select, DatePicker, message, Upload, Button } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import type { UploadFile } from 'antd/es/upload/interface'
import { LeaveRequest, LeaveRequestFormData } from '../types'

const { TextArea } = Input
const { RangePicker } = DatePicker

interface LeaveRequestFormProps {
  visible: boolean
  onCancel: () => void
  onSubmit: (values: LeaveRequestFormData) => void
  loading?: boolean
  request?: LeaveRequest | null
}

const LeaveRequestForm: React.FC<LeaveRequestFormProps> = ({
  visible,
  onCancel,
  onSubmit,
  loading = false
}) => {
  const [form] = Form.useForm()
  const [fileList, setFileList] = useState<UploadFile[]>([])

  // 请假类型选项
  const leaveTypes = [
    { value: 'annual', label: '年假', days: 15 },
    { value: 'sick', label: '病假', days: 30 },
    { value: 'personal', label: '事假', days: 10 },
    { value: 'maternity', label: '产假', days: 128 },
    { value: 'paternity', label: '陪产假', days: 15 },
    { value: 'marriage', label: '婚假', days: 3 },
    { value: 'funeral', label: '丧假', days: 3 },
    { value: 'other', label: '其他', days: 0 }
  ]

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      
      const submitData: LeaveRequestFormData = {
        leaveType: values.leaveType,
        startDate: values.dateRange?.[0]?.format('YYYY-MM-DD'),
        endDate: values.dateRange?.[1]?.format('YYYY-MM-DD'),
        reason: values.reason,
      }
      
      onSubmit(submitData)
      form.resetFields()
      setFileList([])
    } catch (error) {
      message.error('请检查表单填写是否正确')
    }
  }

  const handleCancel = () => {
    form.resetFields()
    setFileList([])
    onCancel()
  }

  return (
    <Modal
      title="请假申请"
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      width={600}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="leaveType"
          label="请假类型"
          rules={[{ required: true, message: '请选择请假类型' }]}
        >
          <Select placeholder="请选择请假类型" options={leaveTypes.map(t => ({ value: t.value, label: `${t.label} (剩余${t.days}天)` }))} />
        </Form.Item>

        <Form.Item
          name="dateRange"
          label="请假时间"
          rules={[{ required: true, message: '请选择请假时间' }]}
        >
          <RangePicker
            style={{ width: '100%' }}
            placeholder={['开始日期', '结束日期']}
            disabledDate={(current) => current && current < dayjs().startOf('day')}
          />
        </Form.Item>

        <Form.Item
          name="reason"
          label="请假原因"
          rules={[
            { required: true, message: '请输入请假原因' },
            { min: 10, message: '请假原因至少10个字符' }
          ]}
        >
          <TextArea 
            rows={4} 
            placeholder="请详细说明请假原因..."
            maxLength={500}
            showCount
          />
        </Form.Item>

        <Form.Item
          name="emergencyContact"
          label="紧急联系人"
          rules={[
            { required: true, message: '请输入紧急联系人' },
            { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
          ]}
        >
          <Input placeholder="请输入紧急联系人手机号" />
        </Form.Item>

        <Form.Item
          name="workHandover"
          label="工作交接"
        >
          <TextArea 
            rows={3} 
            placeholder="请说明工作交接安排..."
            maxLength={300}
            showCount
          />
        </Form.Item>

        <Form.Item
          name="attachments"
          label="相关附件"
        >
          <Upload
            fileList={fileList}
            onChange={({ fileList }) => setFileList(fileList as UploadFile[])}
            beforeUpload={() => false}
            accept=".pdf,.doc,.docx,.jpg,.png"
            maxCount={5}
          >
            <Button icon={<UploadOutlined />}>上传附件</Button>
          </Upload>
          <div style={{ fontSize: '12px', color: '#666', marginTop: 8 }}>
            支持PDF、Word、图片格式，最多5个文件
          </div>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default LeaveRequestForm