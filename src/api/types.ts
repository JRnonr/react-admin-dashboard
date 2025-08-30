// API响应基础类型
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  success: boolean
}

// 分页响应类型
export interface PaginatedResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 错误响应类型
export interface ApiError {
  code: number
  message: string
  details?: unknown
}

// 请求配置类型
export interface RequestConfig {
  showLoading?: boolean
  showError?: boolean
  retry?: boolean
  retryCount?: number
  timeout?: number
  signal?: AbortSignal
}

// HTTP方法类型
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

// 请求参数类型
export interface RequestParams extends Record<string, unknown> {}

// 文件上传类型
export interface UploadFile {
  file: File
  name?: string
  onProgress?: (percent: number) => void
}

// 下载文件类型
export interface DownloadConfig {
  filename?: string
  blob?: boolean
} 