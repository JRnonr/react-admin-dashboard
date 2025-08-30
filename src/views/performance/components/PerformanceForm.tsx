import React, { useState, useEffect } from 'react'
import { 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  message, 
  Table,
  InputNumber
} from 'antd'
import { PerformanceRecord, PerformanceIndicator, PerformanceIndicatorScore } from '../types'
import type { Dayjs } from 'dayjs'

const { TextArea } = Input
const { RangePicker } = DatePicker
const { Option } = Select

interface PerformanceFormProps {
  visible: boolean
  record?: PerformanceRecord | null
  onSubmit: (values: Partial<Omit<PerformanceRecord, 'id' | 'createdAt' | 'updatedAt'>>) => void
  onCancel: () => void
}

type IndicatorInput = Pick<PerformanceIndicatorScore, 'indicatorId' | 'weight' | 'selfScore' | 'selfComment'>

const PerformanceForm: React.FC<PerformanceFormProps> = ({
  visible,
  record,
  onSubmit,
  onCancel
}) => {
  const [form] = Form.useForm()
  // 可扩展：从模板动态加载指标选项
  const [_indicatorOptions] = useState<PerformanceIndicator[]>([
    {
      id: '1',
      name: '工作质量',
      description: '工作成果的质量和准确性',
      weight: 30,
      category: 'work_quality',
      unit: '分',
      minScore: 0,
      maxScore: 100,
      isRequired: true,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: '2',
      name: '工作效率',
      description: '工作完成的速度和效率',
      weight: 25,
      category: 'work_efficiency',
      unit: '分',
      minScore: 0,
      maxScore: 100,
      isRequired: true,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: '3',
      name: '团队协作',
      description: '与同事的协作能力',
      weight: 20,
      category: 'teamwork',
      unit: '分',
      minScore: 0,
      maxScore: 100,
      isRequired: true,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: '4',
      name: '创新能力',
      description: '提出新想法和解决问题的能力',
      weight: 15,
      category: 'innovation',
      unit: '分',
      minScore: 0,
      maxScore: 100,
      isRequired: false,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: '5',
      name: '出勤情况',
      description: '工作出勤和纪律性',
      weight: 10,
      category: 'attendance',
      unit: '分',
      minScore: 0,
      maxScore: 100,
      isRequired: true,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    }
  ])
  void _indicatorOptions

  useEffect(() => {
    if (visible && record) {
      form.setFieldsValue({
        employeeId: record.employeeId,
        employeeName: record.employeeName,
        departmentId: record.departmentId,
        departmentName: record.departmentName,
        templateId: record.templateId,
        templateName: record.templateName,
        period: record.period,
        dateRange: [record.startDate, record.endDate],
        selfEvaluation: record.selfEvaluation,
        indicators: record.indicators
      })
    } else if (visible) {
      form.resetFields()
    }
  }, [visible, record, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const [startDate, endDate] = values.dateRange as [Dayjs, Dayjs]
      
      const submitData = {
        ...values,
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
        selfScore: calculateTotalScore(values.indicators as IndicatorInput[]),
        indicators: (values.indicators as IndicatorInput[]).map((indicator) => ({
          ...indicator,
          finalScore: indicator.selfScore
        }))
      }
      
      onSubmit(submitData)
    } catch (error) {
      message.error('请检查表单填写是否正确')
    }
  }

  const calculateTotalScore = (indicatorScores: IndicatorInput[]) => {
    if (!indicatorScores) return 0
    return indicatorScores.reduce((total: number, item: IndicatorInput) => {
      const score = (item.selfScore || 0) * (item.weight || 0) / 100
      return total + score
    }, 0)
  }

  const indicatorColumns = [
    {
      title: '考核指标',
      dataIndex: 'name',
      key: 'name',
      width: 150
    },
    {
      title: '权重(%)',
      dataIndex: 'weight',
      key: 'weight',
      width: 80,
      render: (weight: number) => `${weight}%`
    },
    {
      title: '自评分数',
      key: 'selfScore',
      width: 120,
      render: (_: unknown, record: IndicatorInput) => (
        <InputNumber
          min={0}
          max={100}
          placeholder="0-100"
          style={{ width: '100%' }}
          onChange={(value) => {
            const currentIndicators = (form.getFieldValue('indicators') || []) as IndicatorInput[]
            const updatedIndicators = currentIndicators.map((ind: IndicatorInput) =>
              ind.indicatorId === record.indicatorId 
                ? { ...ind, selfScore: (value ?? 0) as number }
                : ind
            )
            form.setFieldValue('indicators', updatedIndicators)
          }}
        />
      )
    },
    {
      title: '自评说明',
      key: 'selfComment',
      render: (_: unknown, record: IndicatorInput) => (
        <Input
          placeholder="请说明评分理由"
          onChange={(e) => {
            const currentIndicators = (form.getFieldValue('indicators') || []) as IndicatorInput[]
            const updatedIndicators = currentIndicators.map((ind: IndicatorInput) =>
              ind.indicatorId === record.indicatorId 
                ? { ...ind, selfComment: e.target.value }
                : ind
            )
            form.setFieldValue('indicators', updatedIndicators)
          }}
        />
      )
    }
  ]

  return (
    <Modal
      title="绩效管理"
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      width={1000}
    >
      <Form form={form} layout="vertical">
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 1 }}>
            <Form.Item
              name="employeeName"
              label="员工姓名"
              rules={[{ required: true, message: '请输入员工姓名' }]}
            >
              <Input placeholder="请输入员工姓名" />
            </Form.Item>

            <Form.Item
              name="departmentName"
              label="所属部门"
              rules={[{ required: true, message: '请选择部门' }]}
            >
              <Select placeholder="请选择部门">
                <Option value="技术部">技术部</Option>
                <Option value="产品部">产品部</Option>
                <Option value="运营部">运营部</Option>
                <Option value="人事部">人事部</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="period"
              label="考核周期"
              rules={[{ required: true, message: '请输入考核周期' }]}
            >
              <Input placeholder="例如：2024-Q1" />
            </Form.Item>

            <Form.Item
              name="dateRange"
              label="考核时间范围"
              rules={[{ required: true, message: '请选择考核时间范围' }]}
            >
              <RangePicker style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="selfEvaluation"
              label="自我评价"
            >
              <TextArea rows={4} placeholder="请填写您的自我评价..." />
            </Form.Item>
          </div>

          <div style={{ flex: 1 }}>
            <Table
              columns={indicatorColumns}
              dataSource={form.getFieldValue('indicators') || []}
              rowKey={(row: IndicatorInput) => row.indicatorId}
              pagination={false}
            />
          </div>
        </div>
      </Form>
    </Modal>
  )
}

export default PerformanceForm 