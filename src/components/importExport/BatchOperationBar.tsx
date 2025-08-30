import React, { useState } from 'react'
import { Button, Space, message } from 'antd'
import { 
  ImportOutlined, 
  ExportOutlined, 
  DownloadOutlined
} from '@ant-design/icons'
import ImportExportModal from './ImportExportModal'
import { ExportConfig, ImportConfig, generateImportTemplate } from '../../utils/importExport'

interface BatchOperationBarProps {
  onImport: (data: unknown[]) => void
  onExport: () => void
  exportConfig?: ExportConfig
  importConfig?: ImportConfig
  selectedCount?: number
  totalCount?: number
  variant?: 'block' | 'inline'
  showCount?: boolean
}

const BatchOperationBar: React.FC<BatchOperationBarProps> = ({
  onImport,
  exportConfig,
  importConfig,
  selectedCount = 0,
  totalCount = 0,
  variant = 'block',
  showCount
}) => {
  const [modalVisible, setModalVisible] = useState(false)
  const [modalType, setModalType] = useState<'import' | 'export' | 'both'>('both')

  const isInline = variant === 'inline'
  const shouldShowCount = typeof showCount === 'boolean' ? showCount : !isInline

  const handleImportClick = () => {
    setModalType('import')
    setModalVisible(true)
  }

  const handleExportClick = () => {
    setModalType('export')
    setModalVisible(true)
  }

  const handleImportSuccess = (data: unknown[]) => {
    onImport(data)
    message.success(`成功导入 ${data.length} 条数据`)
  }

  const handleDownloadTemplate = () => {
    if (exportConfig) {
      generateImportTemplate(exportConfig)
      message.success('模板下载成功')
    }
  }

  const Buttons = (
    <Space>
      <Button 
        icon={<ImportOutlined />}
        onClick={handleImportClick}
        disabled={!importConfig}
      >
        导入数据
      </Button>
      <Button 
        icon={<ExportOutlined />}
        onClick={handleExportClick}
        disabled={!exportConfig}
      >
        导出数据
      </Button>
      {importConfig && (
        <Button 
          icon={<DownloadOutlined />}
          size="small"
          onClick={handleDownloadTemplate}
        >
          下载模板
        </Button>
      )}
    </Space>
  )

  return (
    <>
      {isInline ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {Buttons}
          {shouldShowCount && (
            <span style={{ color: '#666' }}>
              共 {totalCount} 条数据{selectedCount > 0 && `，已选择 ${selectedCount} 条`}
            </span>
          )}
        </div>
      ) : (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '16px',
          backgroundColor: '#fafafa',
          borderRadius: '6px',
          marginBottom: '16px'
        }}>
          {Buttons}

          {shouldShowCount && (
            <div>
              <span style={{ color: '#666' }}>
                共 {totalCount} 条数据
                {selectedCount > 0 && `，已选择 ${selectedCount} 条`}
              </span>
            </div>
          )}
        </div>
      )}

      <ImportExportModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onImportSuccess={handleImportSuccess}
        exportConfig={exportConfig}
        importConfig={importConfig}
        type={modalType}
        title={modalType === 'import' ? '数据导入' : modalType === 'export' ? '数据导出' : '数据导入导出'}
      />
    </>
  )
}

export default BatchOperationBar 