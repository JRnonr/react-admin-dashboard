import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Avatar, 
  Upload, 
  message, 
  Row, 
  Col,
  Typography,
  Space,
  Tag
} from 'antd'
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  CameraOutlined,
  SaveOutlined,
  EditOutlined
} from '@ant-design/icons'
import type { UploadProps } from 'antd'
import useAuthStore from '../../store/auth'
import PageHeader from '../../components/PageHeader'

const { Title, Text } = Typography

interface UserProfile {
  id: string
  username: string
  realName: string
  email: string
  phone: string
  avatar: string
  department: string
  position: string
  employeeId: string
  joinDate: string
  status: 'active' | 'inactive'
  lastLogin: string
}

const ProfilePage: React.FC = () => {
  const [form] = Form.useForm()
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const { user, updateUser } = useAuthStore()

  // 从当前登录用户获取数据
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: user?.id || '',
    username: user?.username || '',
    realName: user?.realName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    avatar: user?.avatar || '',
    department: user?.department || '',
    position: user?.position || '',
    employeeId: user?.employeeId || '',
    joinDate: user?.joinDate || '',
    status: user?.status || 'active',
    lastLogin: user?.lastLogin || ''
  })

  // 当用户信息更新时，同步更新个人资料
  useEffect(() => {
    if (user) {
      setUserProfile({
        id: user.id,
        username: user.username,
        realName: user.realName,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        department: user.department,
        position: user.position,
        employeeId: user.employeeId,
        joinDate: user.joinDate,
        status: user.status,
        lastLogin: user.lastLogin
      })
    }
  }, [user])

  const handleEdit = () => {
    setEditing(true)
    form.setFieldsValue({
      realName: userProfile.realName,
      email: userProfile.email,
      phone: userProfile.phone
    })
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      const values = await form.validateFields()
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const updatedProfile = {
        ...userProfile,
        ...values
      }
      
      setUserProfile(updatedProfile)
      
      // 更新全局用户状态
      updateUser({
        realName: values.realName,
        email: values.email,
        phone: values.phone
      })
      
      setEditing(false)
      message.success('个人信息更新成功')
    } catch (error) {
      message.error('更新失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setEditing(false)
    form.resetFields()
  }

  const uploadProps: UploadProps = {
    name: 'avatar',
    showUploadList: false,
    beforeUpload: (file) => {
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
      if (!isJpgOrPng) {
        message.error('只能上传 JPG/PNG 格式的图片!')
        return false
      }
      const isLt2M = file.size / 1024 / 1024 < 2
      if (!isLt2M) {
        message.error('图片大小不能超过 2MB!')
        return false
      }
      return false // 阻止自动上传
    },
    onChange: (info) => {
      if (info.file.status === 'done') {
        message.success('头像上传成功')
      }
    }
  }

  return (
    <div>
      <Card>
        <PageHeader
          title={<><UserOutlined /> 个人资料</>}
          extra={
            !editing && (
              <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
                编辑资料
              </Button>
            )
          }
        />

        <Row gutter={24}>
          <Col span={8}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <Upload {...uploadProps}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <Avatar 
                    size={120} 
                    icon={!userProfile.avatar ? <UserOutlined /> : undefined}
                    src={userProfile.avatar}
                  />
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<CameraOutlined />}
                    size="small"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      border: '2px solid #fff'
                    }}
                  />
                </div>
              </Upload>
              <div style={{ marginTop: 16 }}>
                <Title level={4} style={{ margin: '8px 0' }}>
                  {userProfile.realName}
                </Title>
                <Text type="secondary">{userProfile.position}</Text>
                <div style={{ marginTop: 8 }}>
                  <Tag color={userProfile.status === 'active' ? 'green' : 'red'}>
                    {userProfile.status === 'active' ? '在职' : '离职'}
                  </Tag>
                </div>
              </div>
            </div>

            <Card size="small" title="基本信息">
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary">员工编号：</Text>
                <Text>{userProfile.employeeId}</Text>
              </div>
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary">所属部门：</Text>
                <Text>{userProfile.department}</Text>
              </div>
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary">入职时间：</Text>
                <Text>{userProfile.joinDate}</Text>
              </div>
              <div>
                <Text type="secondary">最后登录：</Text>
                <Text>{userProfile.lastLogin}</Text>
              </div>
            </Card>
          </Col>

          <Col span={16}>
            <Card title="详细信息">
              <Form
                form={form}
                layout="vertical"
                disabled={!editing}
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name="realName"
                      label="真实姓名"
                      rules={[{ required: true, message: '请输入真实姓名' }]}
                    >
                      <Input prefix={<UserOutlined />} placeholder="请输入真实姓名" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="phone"
                      label="联系电话"
                      rules={[{ required: true, message: '请输入联系电话' }]}
                    >
                      <Input prefix={<PhoneOutlined />} placeholder="请输入联系电话" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="email"
                      label="邮箱"
                      rules={[{ required: true, type: 'email', message: '请输入有效的邮箱地址' }]}
                    >
                      <Input prefix={<MailOutlined />} placeholder="请输入邮箱地址" />
                    </Form.Item>
                  </Col>
                </Row>

                <Space style={{ marginTop: 16 }}>
                  <Button onClick={handleCancel}>取消</Button>
                  <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={handleSave}>保存</Button>
                </Space>
              </Form>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

export default ProfilePage 