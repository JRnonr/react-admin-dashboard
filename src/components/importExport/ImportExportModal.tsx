import React, { useState } from 'react'
import { Modal, Upload, Button, Space, Alert, Progress, Typography, Steps } from 'antd'
import { UploadOutlined, DownloadOutlined, FileExcelOutlined } from '@ant-design/icons'
import { importFromExcel, exportToExcel, generateImportTemplate, ExportConfig, ImportConfig } from '../../utils/importExport'

const { Text, Title } = Typography
const { Step } = Steps

interface ImportExportModalProps {
  visible: boolean
  onCancel: () => void
  onImportSuccess: (data: unknown[]) => void
  exportConfig?: ExportConfig
  importConfig?: ImportConfig
  title?: string
  type: 'import' | 'export' | 'both'
}

const ImportExportModal: React.FC<ImportExportModalProps> = ({
  visible,
  onCancel,
  onImportSuccess,
  exportConfig,
  importConfig,
  title = '数据导入导出',
  type
}) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [importing, setImporting] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [importProgress, setImportProgress] = useState(0)
  const [importResult, setImportResult] = useState<{
    success: boolean
    message: string
    errors?: string[]
    data?: unknown[]
  } | null>(null)

  const handleImport = async (file: File) => {
    if (!importConfig) return

    setImporting(true)
    setImportProgress(0)
    setImportResult(null)

    // 模拟进度
    const progressTimer = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressTimer)
          return 90
        }
        return prev + 10
      })
    }, 100)

    try {
      const result = await importFromExcel(file, importConfig)
      
      clearInterval(progressTimer)
      setImportProgress(100)
      setImportResult(result)

      if (result.success && result.data) {
        onImportSuccess(result.data)
        setTimeout(() => {
          onCancel()
          setCurrentStep(0)
          setImportProgress(0)
          setImportResult(null)
        }, 1500)
      }
    } catch (error) {
      clearInterval(progressTimer)
      setImportProgress(0)
      setImportResult({
        success: false,
        message: '导入过程中发生错误'
      })
    } finally {
      setImporting(false)
    }
  }

  const handleExport = async () => {
    if (!exportConfig) return

    setExporting(true)
    try {
      const result = await exportToExcel(exportConfig)
      if (result.success) {
        // 导出成功提示
      }
    } catch (error) {
      console.error('导出失败:', error)
    } finally {
      setExporting(false)
    }
  }

  const handleDownloadTemplate = () => {
    if (exportConfig) {
      generateImportTemplate(exportConfig)
    }
  }

  const uploadProps = {
    name: 'file',
    accept: '.xlsx,.xls',
    beforeUpload: (file: File) => {
      handleImport(file)
      return false // 阻止自动上传
    },
    showUploadList: false
  }

  const renderImportStep = () => (
    <div>
      <Title level={4}>数据导入</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        请选择要导入的 Excel 文件，支持 .xlsx 和 .xls 格式
      </Text>

      <Space direction="vertical" style={{ width: '100%' }}>
        <Button 
          icon={<DownloadOutlined />} 
          onClick={handleDownloadTemplate}
          style={{ marginBottom: 16 }}
        >
          下载导入模板
        </Button>

        <Upload {...uploadProps}>
          <Button 
            icon={<UploadOutlined />} 
            loading={importing}
            disabled={importing}
            style={{ width: '100%', height: '100px' }}
          >
            点击或拖拽文件到此区域上传
          </Button>
        </Upload>

        {importing && (
          <div style={{ marginTop: 16 }}>
            <Text>正在导入数据...</Text>
            <Progress percent={importProgress} status="active" />
          </div>
        )}

        {importResult && (
          <Alert
            message={importResult.message}
            type={importResult.success ? 'success' : 'error'}
            showIcon
            style={{ marginTop: 16 }}
            description={
              importResult.errors && importResult.errors.length > 0 ? (
                <div>
                  <Text strong>错误详情:</Text>
                  <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                    {importResult.errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              ) : null
            }
          />
        )}
      </Space>
    </div>
  )

  const renderExportStep = () => (
    <div>
      <Title level={4}>数据导出</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        将当前数据导出为 Excel 文件
      </Text>

      <Space direction="vertical" style={{ width: '100%' }}>
        <Button 
          type="primary"
          icon={<FileExcelOutlined />}
          loading={exporting}
          onClick={handleExport}
          style={{ width: '100%', height: '60px' }}
        >
          {exporting ? '正在导出...' : '导出 Excel 文件'}
        </Button>

        {exportConfig && (
          <div style={{ marginTop: 16, padding: 16, backgroundColor: '#f5f5f5', borderRadius: 6 }}>
            <Text strong>导出信息:</Text>
            <br />
            <Text>文件名: {exportConfig.filename}.xlsx</Text>
            <br />
            <Text>数据条数: {exportConfig.data.length}</Text>
            <br />
            <Text>包含字段: {exportConfig.columns.map(col => col.title).join(', ')}</Text>
          </div>
        )}
      </Space>
    </div>
  )

  const steps = [
    {
      title: '选择操作',
      content: (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <Space direction="vertical" size="large">
            {(type === 'import' || type === 'both') && (
              <Button 
                size="large" 
                icon={<UploadOutlined />}
                onClick={() => setCurrentStep(1)}
                style={{ width: 200, height: 60 }}
              >
                导入数据
              </Button>
            )}
            {(type === 'export' || type === 'both') && (
              <Button 
                size="large" 
                icon={<DownloadOutlined />}
                onClick={() => setCurrentStep(type === 'both' ? 2 : 1)}
                style={{ width: 200, height: 60 }}
              >
                导出数据
              </Button>
            )}
          </Space>
        </div>
      )
    }
  ]

  if (type === 'import') {
    steps.push({ title: '导入数据', content: renderImportStep() })
  } else if (type === 'export') {
    steps.push({ title: '导出数据', content: renderExportStep() })
  } else {
    steps.push(
      { title: '导入数据', content: renderImportStep() },
      { title: '导出数据', content: renderExportStep() }
    )
  }

  return (
    <Modal
      title={title}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
      destroyOnClose
    >
      <Steps current={currentStep} style={{ marginBottom: 24 }}>
        {steps.map((step, index) => (
          <Step key={index} title={step.title} />
        ))}
      </Steps>

      <div style={{ minHeight: 300 }}>
        {steps[currentStep].content}
      </div>

      {currentStep > 0 && (
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Space>
            <Button onClick={() => setCurrentStep(currentStep - 1)}>
              上一步
            </Button>
            <Button onClick={onCancel}>
              取消
            </Button>
          </Space>
        </div>
      )}
    </Modal>
  )
}

export default ImportExportModal 