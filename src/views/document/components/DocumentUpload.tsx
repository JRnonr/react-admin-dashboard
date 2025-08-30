import React, { useState } from 'react'
import { Modal, Form, Input, Select, Upload, Switch, App } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { DocumentCategory, Document } from '../types'

const { TextArea } = Input
const { Dragger } = Upload

interface UploadPayload {
  employeeId: string
  category: Document['category']
  description?: string
  isPublic: boolean
  file: File
}

interface DocumentUploadProps {
  visible: boolean
  categories: DocumentCategory[]
  onUpload: (uploadData: UploadPayload) => void
  onCancel: () => void
  loading: boolean
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
  visible,
  categories,
  onUpload,
  onCancel,
  loading
}) => {
  const { message: antdMessage } = App.useApp()
  const [form] = Form.useForm()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('')

  // 获取文件类型限制
  const getAcceptedTypes = (categoryCode: string) => {
    const category = categories.find(c => c.code === categoryCode)
    return category?.allowedTypes.map(type => `.${type}`).join(',') || ''
  }

  // 获取文件大小限制
  const getMaxFileSize = (categoryCode: string) => {
    const category = categories.find(c => c.code === categoryCode)
    return category?.maxFileSize || 5242880 // 默认5MB
  }

  // 处理文件上传
  const handleFileChange = (info: { file: { status?: string; originFileObj?: File; name: string } }) => {
    const { file } = info
    
    if (file.status === 'removed') {
      setSelectedFile(null)
      return
    }

    if (file.originFileObj) {
      setSelectedFile(file.originFileObj)
      antdMessage.success(`${file.name} 文件选择成功`)
    }
  }

  // 处理分类变化
  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value)
    form.setFieldsValue({ file: undefined })
    setSelectedFile(null)
  }

  // 处理表单提交
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      
      if (!selectedFile) {
        antdMessage.error('请选择要上传的文件')
        return
      }

      // 检查文件大小
      const maxSize = getMaxFileSize(values.category)
      if (selectedFile.size > maxSize) {
        antdMessage.error(`文件大小不能超过 ${Math.round(maxSize / 1024 / 1024)}MB`)
        return
      }

      // 检查文件类型
      const acceptedTypes = getAcceptedTypes(values.category)
      const fileExtension = selectedFile.name.split('.').pop()?.toLowerCase()
      if (!acceptedTypes.includes(`.${fileExtension}`)) {
        antdMessage.error('不支持的文件类型')
        return
      }

      onUpload({
        ...values,
        file: selectedFile
      })
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 重置表单
  const handleCancel = () => {
    form.resetFields()
    setSelectedFile(null)
    setSelectedCategory('')
    onCancel()
  }

  const uploadProps = {
    name: 'file',
    multiple: false,
    beforeUpload: () => false, // 阻止自动上传
    onChange: handleFileChange,
    accept: selectedCategory ? getAcceptedTypes(selectedCategory) : undefined,
  }

  return (
    <Modal
      title="上传档案"
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={600}
      okText="上传"
      cancelText="取消"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          isPublic: false
        }}
      >
        <Form.Item
          name="employeeId"
          label="选择员工"
          rules={[{ required: true, message: '请选择员工' }]}
        >
          <Select placeholder="请选择员工">
            <Select.Option value="1">张三</Select.Option>
            <Select.Option value="2">李四</Select.Option>
            <Select.Option value="3">王五</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="category"
          label="档案分类"
          rules={[{ required: true, message: '请选择档案分类' }]}
        >
          <Select 
            placeholder="请选择档案分类"
            onChange={handleCategoryChange}
          >
            {categories.map(category => (
              <Select.Option key={category.code} value={category.code}>
                {category.name}
                {category.isRequired && <span style={{ color: '#ff4d4f' }}> *</span>}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="description"
          label="档案描述"
        >
          <TextArea 
            rows={3} 
            placeholder="请输入档案描述（可选）"
          />
        </Form.Item>

        <Form.Item
          name="isPublic"
          label="是否公开"
          valuePropName="checked"
        >
          <Switch 
            checkedChildren="公开" 
            unCheckedChildren="私有"
          />
        </Form.Item>

        <Form.Item
          name="file"
          label="选择文件"
          rules={[{ required: true, message: '请选择文件' }]}
        >
          <Dragger {...uploadProps}>
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">
              {selectedCategory && (
                <>
                  支持的文件类型: {getAcceptedTypes(selectedCategory).replace(/\./g, '')}<br />
                  最大文件大小: {Math.round(getMaxFileSize(selectedCategory) / 1024 / 1024)}MB
                </>
              )}
            </p>
          </Dragger>
        </Form.Item>

        {selectedFile && (
          <div style={{ marginTop: 16, padding: 12, backgroundColor: '#f6f6f6', borderRadius: 6 }}>
            <div>已选择文件: {selectedFile.name}</div>
            <div>文件大小: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</div>
          </div>
        )}
      </Form>
    </Modal>
  )
}

export default DocumentUpload 