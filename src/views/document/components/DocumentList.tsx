import React, { useState } from 'react'
import { Table, Button, Space, Tag, message, Input, Select, Typography, Tooltip, Popconfirm, Row, Col } from 'antd'
import { 
  FileTextOutlined,
  FileImageOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileExcelOutlined
} from '@ant-design/icons'
import { Document, DocumentCategory } from '../types'

const { Search } = Input
const { Option } = Select
const { Text } = Typography

interface DocumentListProps {
  documents: Document[]
  categories: DocumentCategory[]
  onDelete?: (document: Document) => Promise<void>
  onDownload?: (document: Document) => Promise<void>
  loading?: boolean
  onEdit?: (document: Document) => void
  hasEditPermission?: boolean
}



const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  categories,
  onDelete,
  onDownload,
  loading = false,
  onEdit,
  hasEditPermission = false
}) => {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined)
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined)

  // 获取文件类型图标
  const getFileIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case 'pdf':
        return <FilePdfOutlined style={{ color: '#f5222d' }} />
      case 'doc':
      case 'docx':
        return <FileWordOutlined style={{ color: '#1890ff' }} />
      case 'xls':
      case 'xlsx':
        return <FileExcelOutlined style={{ color: '#52c41a' }} />
      case 'jpg':
      case 'jpeg':
      case 'png':
        return <FileImageOutlined style={{ color: '#faad14' }} />
      default:
        return <FileTextOutlined style={{ color: '#666' }} />
    }
  }

  // 格式化文件大小
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // 过滤文档
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.originalName.toLowerCase().includes(searchText.toLowerCase()) ||
                         doc.employeeName.toLowerCase().includes(searchText.toLowerCase()) ||
                         (doc.description || '').toLowerCase().includes(searchText.toLowerCase())
    const matchesCategory = !selectedCategory || doc.category === selectedCategory
    const matchesStatus = !selectedStatus || doc.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })



  // 处理下载
  const handleDownload = async (document: Document) => {
    try {
      await onDownload?.(document)
      message.success('档案下载成功')
    } catch (error) {
      message.error('档案下载失败')
    }
  }

  const columns = [
    {
      title: '档案信息',
      key: 'info',
      render: (_: unknown, record: Document) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ marginRight: 12 }}>
            {getFileIcon(record.fileType)}
          </div>
          <div>
            <div style={{ fontWeight: 'bold' }}>{record.originalName}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.employeeName} • {record.categoryName}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>
              {formatFileSize(record.fileSize)} • {record.uploadTime}
            </div>
          </div>
        </div>
      )
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      render: (text: string) => (
        <Tooltip title={text}>
          <Text ellipsis style={{ maxWidth: 200 }}>
            {text}
          </Text>
        </Tooltip>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '正常' : '已删除'}
        </Tag>
      )
    },
    {
      title: '下载次数',
      dataIndex: 'downloadCount',
      key: 'downloadCount',
      render: (count: number) => (
        <Text style={{ color: '#666' }}>{count}</Text>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Document) => (
        <Space size="middle">
          {hasEditPermission && onEdit && (
            <Button type="link" size="small" onClick={() => onEdit(record)}>
              编辑
            </Button>
          )}
          {hasEditPermission && onDelete && (
            <Popconfirm
              title="确定要删除这个文档吗？"
              onConfirm={() => onDelete(record)}
              okText="确定"
              cancelText="取消"
            >
              <Button type="link" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          )}
          <Button type="link" size="small" onClick={() => handleDownload(record)}>
            下载
          </Button>
        </Space>
      )
    }
  ]

  return (
    <div>
      {/* 搜索和筛选区域 */}
      <div style={{ 
        marginBottom: '16px', 
        padding: '16px', 
        background: '#fafafa', 
        borderRadius: '8px' 
      }}>
        <Row gutter={[16, 16]} align="middle">
          <Col span={8}>
            <Search
              placeholder="搜索文档名称、员工姓名或描述"
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onSearch={setSearchText}
            />
          </Col>
          <Col span={4}>
            <Select
              placeholder="选择分类"
              allowClear
              style={{ width: '100%' }}
              value={selectedCategory}
              onChange={setSelectedCategory}
            >
              {categories.map(category => (
                <Option key={category.code} value={category.code}>
                  {category.name}
                </Option>
              ))}
            </Select>
          </Col>
          <Col span={4}>
            <Select
              placeholder="选择状态"
              allowClear
              style={{ width: '100%' }}
              value={selectedStatus}
              onChange={setSelectedStatus}
            >
              <Option value="active">正常</Option>
              <Option value="deleted">已删除</Option>
            </Select>
          </Col>
          <Col span={8}>
            <Space>
              <Button onClick={() => {
                setSearchText('')
                setSelectedCategory(undefined)
                setSelectedStatus(undefined)
              }}>
                重置
            </Button>
              <Text type="secondary">
                共 {filteredDocuments.length} 条记录
              </Text>
        </Space>
          </Col>
        </Row>
      </div>

      {/* 文档列表表格 */}
      <Table
        columns={columns}
        dataSource={filteredDocuments}
        rowKey="id"
        loading={loading}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
          pageSize: 10,
          pageSizeOptions: ['10', '20', '50']
        }}
        scroll={{ x: 1200 }}
      />
    </div>
  )
}

export default DocumentList 