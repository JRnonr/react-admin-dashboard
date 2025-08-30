import api from './instance'
import { ApiResponse, RequestConfig, RequestParams, HttpMethod } from './types'

// 基础请求函数
const request = async <T = unknown>(
  method: HttpMethod,
  url: string,
  data?: unknown,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  const response = await api.request({
    method,
    url,
    data: method === 'GET' ? undefined : data,
    params: method === 'GET' ? data : undefined,
    timeout: config?.timeout,
  })

  const raw: unknown = response.data
  // 兼容两类返回：
  // 1) 标准 { code, message, success, data }
  // 2) 直接数组/对象（如 json-server）
  if (
    raw && typeof raw === 'object' &&
    (Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'data') ||
     Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'success') ||
     Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'code'))
  ) {
    return raw as ApiResponse<T>
  }

  return {
    code: 200,
    message: 'ok',
    success: true,
    data: raw as T,
  }
}

// GET请求
export const get = <T = unknown>(
  url: string,
  params?: RequestParams,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  return request<T>('GET', url, params, config)
}

// POST请求
export const post = <T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  return request<T>('POST', url, data, config)
}

// PUT请求
export const put = <T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  return request<T>('PUT', url, data, config)
}

// DELETE请求
export const del = <T = unknown>(
  url: string,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  return request<T>('DELETE', url, undefined, config)
}

// PATCH请求
export const patch = <T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  return request<T>('PATCH', url, data, config)
}

// 文件上传
export const upload = async <T = unknown>(
  url: string,
  file: File,
  onProgress?: (percent: number) => void,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onProgress(percent)
      }
    },
    timeout: config?.timeout,
  })

  const raw: unknown = response.data
  if (
    raw && typeof raw === 'object' &&
    (Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'data') ||
     Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'success') ||
     Object.prototype.hasOwnProperty.call(raw as Record<string, unknown>, 'code'))
  ) {
    return raw as ApiResponse<T>
  }

  return {
    code: 200,
    message: 'ok',
    success: true,
    data: raw as T,
  }
}

// 文件下载
export const download = async (
  url: string,
  filename?: string,
  config?: RequestConfig
): Promise<void> => {
  const response = await api.get(url, {
    responseType: 'blob',
    timeout: config?.timeout,
  })

  const blob = new Blob([response.data])
  const downloadUrl = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = filename || 'download'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(downloadUrl)
}

export default {
  get,
  post,
  put,
  delete: del,
  patch,
  upload,
  download,
} 