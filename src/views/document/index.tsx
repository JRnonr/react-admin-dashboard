import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Button, App, Tabs } from 'antd'
import { 
  FileTextOutlined, 
  UploadOutlined, 
  BarChartOutlined,
  UserOutlined,
  DownloadOutlined
} from '@ant-design/icons'
import DocumentList from './components/DocumentList'
import DocumentUpload from './components/DocumentUpload'
import { usePermission } from '../../permissions/usePermission'
import { Document, DocumentCategory } from './types'
import PageHeader from '../../components/PageHeader'

const DocumentManagement: React.FC = () => {
  const { message: antdMessage } = App.useApp()
  const { hasPermission } = usePermission()
  const [activeTab, setActiveTab] = useState('list')
  const [documents, setDocuments] = useState<Document[]>([])
  const [categories, setCategories] = useState<DocumentCategory[]>([])
  const [loading, setLoading] = useState(false)
  const [uploadVisible, setUploadVisible] = useState(false)

  // 模拟档案数据
  useEffect(() => {
    setDocuments([
      {
        id: '1',
        employeeId: '1',
        employeeName: '张三',
        fileName: 'contract_zhangsan_2024.pdf',
        originalName: '劳动合同.pdf',
        fileType: 'pdf',
        fileSize: 1024000,
        category: 'contract',
        categoryName: '劳动合同',
        description: '2024年劳动合同',
        uploadTime: '2024-01-15 10:30:00',
        uploaderId: '1',
        uploaderName: '管理员',
        isPublic: false,
        downloadCount: 5,
        status: 'active',
        createdAt: '2024-01-15 10:30:00',
        updatedAt: '2024-01-15 10:30:00'
      },
      {
        id: '2',
        employeeId: '1',
        employeeName: '张三',
        fileName: 'id_card_zhangsan.jpg',
        originalName: '身份证.jpg',
        fileType: 'jpg',
        fileSize: 512000,
        category: 'id_card',
        categoryName: '身份证',
        description: '身份证正反面',
        uploadTime: '2024-01-10 14:20:00',
        uploaderId: '1',
        uploaderName: '管理员',
        isPublic: false,
        downloadCount: 2,
        status: 'active',
        createdAt: '2024-01-10 14:20:00',
        updatedAt: '2024-01-10 14:20:00'
      },
      {
        id: '3',
        employeeId: '2',
        employeeName: '李四',
        fileName: 'certificate_lisi_2024.pdf',
        originalName: '学历证书.pdf',
        fileType: 'pdf',
        fileSize: 2048000,
        category: 'certificate',
        categoryName: '学历证书',
        description: '本科毕业证书',
        uploadTime: '2024-01-12 09:15:00',
        uploaderId: '1',
        uploaderName: '管理员',
        isPublic: true,
        downloadCount: 8,
        status: 'active',
        createdAt: '2024-01-12 09:15:00',
        updatedAt: '2024-01-12 09:15:00'
      }
    ])

    setCategories([
      {
        id: '1',
        name: '劳动合同',
        code: 'contract',
        description: '员工劳动合同文件',
        isRequired: true,
        maxFileSize: 5242880, // 5MB
        allowedTypes: ['pdf', 'doc', 'docx'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      },
      {
        id: '2',
        name: '身份证',
        code: 'id_card',
        description: '身份证正反面照片',
        isRequired: true,
        maxFileSize: 2097152, // 2MB
        allowedTypes: ['jpg', 'jpeg', 'png'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      },
      {
        id: '3',
        name: '学历证书',
        code: 'certificate',
        description: '学历、学位证书',
        isRequired: false,
        maxFileSize: 5242880, // 5MB
        allowedTypes: ['pdf', 'jpg', 'jpeg', 'png'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      },
      {
        id: '4',
        name: '照片',
        code: 'photo',
        description: '员工照片',
        isRequired: false,
        maxFileSize: 1048576, // 1MB
        allowedTypes: ['jpg', 'jpeg', 'png'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      },
      {
        id: '5',
        name: '简历',
        code: 'resume',
        description: '个人简历',
        isRequired: false,
        maxFileSize: 5242880, // 5MB
        allowedTypes: ['pdf', 'doc', 'docx'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      },
      {
        id: '6',
        name: '其他',
        code: 'other',
        description: '其他相关文件',
        isRequired: false,
        maxFileSize: 10485760, // 10MB
        allowedTypes: ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'xls', 'xlsx'],
        createdAt: '2024-01-01 00:00:00',
        updatedAt: '2024-01-01 00:00:00'
      }
    ])
  }, [])

  // 处理档案上传
  const handleUpload = async (uploadData: { employeeId: string; category: Document['category']; description?: string; isPublic: boolean; file: File }) => {
    try {
      setLoading(true)
      // 模拟上传过程
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newDocument: Document = {
        id: Date.now().toString(),
        employeeId: uploadData.employeeId,
        employeeName: '张三', // 这里应该根据employeeId获取姓名
        fileName: uploadData.file.name,
        originalName: uploadData.file.name,
        fileType: uploadData.file.name.split('.').pop() || '',
        fileSize: uploadData.file.size,
        category: uploadData.category,
        categoryName: categories.find(c => c.code === uploadData.category)?.name || '',
        description: uploadData.description,
        uploadTime: new Date().toISOString(),
        uploaderId: '1',
        uploaderName: '当前用户',
        isPublic: uploadData.isPublic,
        downloadCount: 0,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      setDocuments(prev => [newDocument, ...prev])
      setUploadVisible(false)
      antdMessage.success('档案上传成功！')
    } catch (error) {
      antdMessage.error('档案上传失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 添加缺失的 handleEdit 函数
  const handleEdit = async (_document: Document): Promise<void> => { void _document;
    // 实现编辑逻辑
    antdMessage.info('编辑功能待实现')
  }

  // 修改 handleDelete 函数签名以匹配接口
  const handleDelete = async (document: Document) => {
    try {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setDocuments(prev => prev.filter(doc => doc.id !== document.id))
      antdMessage.success('档案删除成功！')
    } catch (error) {
      antdMessage.error('档案删除失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 处理档案下载
  const handleDownload = async (document: Document) => {
    try {
      // 模拟下载过程
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // 更新下载次数
      setDocuments(prev => prev.map(doc => 
        doc.id === document.id 
          ? { ...doc, downloadCount: doc.downloadCount + 1 }
          : doc
      ))
      
      antdMessage.success('档案下载成功！')
    } catch (error) {
      antdMessage.error('档案下载失败，请重试')
    }
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* 页面标题和操作按钮 */}
      <PageHeader 
        title="文档管理" 
        icon={<FileTextOutlined />} 
        extra={
          <>
            {hasPermission('document:create') && (
              <Button 
                type="primary" 
                icon={<UploadOutlined />}
                onClick={() => setUploadVisible(true)}
              >
                上传文档
              </Button>
            )}
          </>
        }
      />

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <FileTextOutlined style={{ fontSize: '24px', color: '#1890ff', marginRight: 12 }} />
              <div>
                <div style={{ fontSize: '12px', color: '#666' }}>总文档数</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                  {documents.length}
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <UserOutlined style={{ fontSize: '24px', color: '#52c41a', marginRight: 12 }} />
              <div>
                <div style={{ fontSize: '12px', color: '#666' }}>涉及员工</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                  {new Set(documents.map(d => d.employeeId)).size}
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <DownloadOutlined style={{ fontSize: '24px', color: '#fa8c16', marginRight: 12 }} />
              <div>
                <div style={{ fontSize: '12px', color: '#666' }}>总下载次数</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fa8c16' }}>
                  {documents.reduce((sum, doc) => sum + doc.downloadCount, 0)}
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <BarChartOutlined style={{ fontSize: '24px', color: '#722ed1', marginRight: 12 }} />
              <div>
                <div style={{ fontSize: '12px', color: '#666' }}>文档分类</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#722ed1' }}>
                  {categories.length}
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 主要内容区域 */}
      <Card>
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          items={[
            {
              key: 'list',
              label: '文档列表',
              children: (
                <DocumentList 
                  documents={documents}
                  categories={categories}
                  onEdit={hasPermission('document:edit') ? handleEdit : undefined}
                  onDelete={hasPermission('document:delete') ? handleDelete : undefined}
                  onDownload={handleDownload}
                  hasEditPermission={hasPermission('document:edit')}
                />
              ),
            },
          ]}
        />
      </Card>

      {/* 文档上传对话框 */}
      <DocumentUpload
        visible={uploadVisible}
        categories={categories}
        onUpload={handleUpload}
        onCancel={() => setUploadVisible(false)}
        loading={loading}
      />
    </div>
  )
}

export default DocumentManagement 