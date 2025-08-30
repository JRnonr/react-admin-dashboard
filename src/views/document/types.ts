export interface Document {
  id: string
  employeeId: string
  employeeName: string
  fileName: string
  originalName: string
  fileType: string
  fileSize: number
  category: 'contract' | 'certificate' | 'photo' | 'id_card' | 'resume' | 'other'
  categoryName: string
  description?: string
  uploadTime: string
  uploaderId: string
  uploaderName: string
  isPublic: boolean
  downloadCount: number
  status: 'active' | 'archived' | 'deleted'
  createdAt: string
  updatedAt: string
}

export interface DocumentCategory {
  id: string
  name: string
  code: string
  description?: string
  isRequired: boolean
  maxFileSize: number
  allowedTypes: string[]
  createdAt: string
  updatedAt: string
}

export interface DocumentUploadData {
  employeeId: string
  category: string
  description?: string
  isPublic: boolean
  file: File
}

export interface DocumentSearchParams {
  employeeName?: string
  category?: string
  uploadTimeRange?: [string, string]
  isPublic?: boolean
  status?: string
} 