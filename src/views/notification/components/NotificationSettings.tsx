import React from 'react'
import { Card, Form, Switch, TimePicker, Space, Button, Divider, Typography, Alert } from 'antd'
import { BellOutlined, ClockCircleOutlined, MailOutlined } from '@ant-design/icons'
import { NotificationSettings as SettingsType } from '../types'
import dayjs from 'dayjs'

const { Title, Text } = Typography

interface NotificationSettingsProps {
  settings: SettingsType
  onSave: (settings: SettingsType) => void
  loading: boolean
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({
  settings,
  onSave,
  loading
}) => {
  const [form] = Form.useForm()

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const updatedSettings: SettingsType = {
        ...values,
        quietHours: {
          enabled: values.quietHours?.enabled || false,
          startTime: values.quietHours?.startTime?.format('HH:mm') || '22:00',
          endTime: values.quietHours?.endTime?.format('HH:mm') || '08:00'
        }
      }
      onSave(updatedSettings)
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  return (
    <Card>
      <div style={{ marginBottom: 24 }}>
        <Title level={4}>
          <BellOutlined /> 通知设置
        </Title>
        <Text type="secondary">
          配置您的通知偏好，管理接收通知的方式和时间
        </Text>
      </div>

      <Form
        form={form}
        layout="vertical"
        initialValues={{
          ...settings,
          quietHours: {
            ...settings.quietHours,
            startTime: settings.quietHours.startTime ? dayjs(settings.quietHours.startTime, 'HH:mm') : dayjs('22:00', 'HH:mm'),
            endTime: settings.quietHours.endTime ? dayjs(settings.quietHours.endTime, 'HH:mm') : dayjs('08:00', 'HH:mm')
          }
        }}
      >
        <Card size="small" style={{ marginBottom: 16 }}>
          <Title level={5}>
            <MailOutlined /> 通知方式
          </Title>
          <Form.Item
            name="emailNotifications"
            label="邮件通知"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <Form.Item
            name="pushNotifications"
            label="推送通知"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Card>

        <Card size="small" style={{ marginBottom: 16 }}>
          <Title level={5}>
            <BellOutlined /> 通知类型
          </Title>
          <Form.Item
            name="workflowNotifications"
            label="工作流通知"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <Form.Item
            name="systemNotifications"
            label="系统通知"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Card>

        <Card size="small" style={{ marginBottom: 16 }}>
          <Title level={5}>
            <ClockCircleOutlined /> 免打扰时间
          </Title>
          <Form.Item
            name={['quietHours', 'enabled']}
            label="启用免打扰"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => 
              prevValues.quietHours?.enabled !== currentValues.quietHours?.enabled
            }
          >
            {({ getFieldValue }) => {
              const quietHoursEnabled = getFieldValue(['quietHours', 'enabled'])
              return quietHoursEnabled ? (
                <Space>
                  <Form.Item
                    name={['quietHours', 'startTime']}
                    label="开始时间"
                  >
                    <TimePicker format="HH:mm" />
                  </Form.Item>
                  <Form.Item
                    name={['quietHours', 'endTime']}
                    label="结束时间"
                  >
                    <TimePicker format="HH:mm" />
                  </Form.Item>
                </Space>
              ) : null
            }}
          </Form.Item>
        </Card>

        <Divider />

        <Space>
          <Button 
            type="primary" 
            onClick={handleSubmit}
            loading={loading}
          >
            保存设置
          </Button>
          <Button onClick={() => form.resetFields()}>
            重置
          </Button>
        </Space>
      </Form>

      <Alert
        message="设置说明"
        description="免打扰时间内，您将不会收到推送通知，但邮件通知仍会正常发送。"
        type="info"
        showIcon
        style={{ marginTop: 16 }}
      />
    </Card>
  )
}

export default NotificationSettings 