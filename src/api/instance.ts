import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { message as antdMessage } from 'antd'
import { StorageManager, STORAGE_KEYS } from '../utils/storage'
import { AUTH_ENDPOINTS } from './endpoints'

// 扩展Axios配置类型
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  showLoading?: boolean
  retry?: boolean
  retryCount?: number
  retryDelay?: number
  _retry?: boolean
}

interface AxiosErrorLike {
  config?: CustomAxiosRequestConfig
  request?: unknown
  response?: {
    status: number
    data?: { message?: string; [k: string]: unknown }
  }
}

interface RefreshResponseShape {
  data?: {
    token?: string
    accessToken?: string
    refreshToken?: string
  }
  token?: string
  accessToken?: string
  refreshToken?: string
}

interface MaybeApiResponseShape {
  success?: boolean
  message?: string
  [k: string]: unknown
}

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 统一获取 message 实例（不依赖 React Hook）
const getMessage = () => antdMessage

// 重试机制
const retryRequest = async (
  config: CustomAxiosRequestConfig,
  retryCount: number = 3,
  retryDelay: number = 1000
): Promise<AxiosResponse> => {
  let lastError: unknown

  for (let i = 0; i < retryCount; i++) {
    try {
      return await axios(config)
    } catch (err: unknown) {
      lastError = err
      const error = err as AxiosErrorLike
      
      // 如果不是网络错误或超时，不重试
      if (error.response && error.response.status >= 400 && error.response.status < 500) {
        throw err
      }

      // 最后一次重试失败，抛出错误
      if (i === retryCount - 1) {
        throw err
      }

      // 等待后重试
      await new Promise(resolve => setTimeout(resolve, retryDelay * (i + 1)))
    }
  }

  throw lastError
}

// ---------------- Token 刷新管理（单例刷新 + 请求队列）----------------
let isRefreshing = false
let refreshSubscribers: Array<(token: string) => void> = []

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb)
}

const onTokenRefreshed = (token: string) => {
  refreshSubscribers.forEach(cb => cb(token))
  refreshSubscribers = []
}

const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = StorageManager.get<string>(STORAGE_KEYS.AUTH_REFRESH_TOKEN)
  if (!refreshToken) {
    throw new Error('Missing refresh token')
  }

  // 使用裸 axios 调用刷新接口，避免递归触发自身拦截器
  const resp = await axios.post(
    `/api${AUTH_ENDPOINTS.REFRESH_TOKEN}`,
    { refreshToken }
  )

  const data: unknown = resp.data
  // 兼容 ApiResponse 或直返
  const rr: RefreshResponseShape = (data && typeof data === 'object') ? (data as RefreshResponseShape) : {}
  const payload = rr.data ?? rr
  const newToken: string | undefined = payload?.token || payload?.accessToken
  const newRefreshToken: string | undefined = payload?.refreshToken

  if (!newToken) {
    throw new Error('Invalid refresh response')
  }

  StorageManager.set(STORAGE_KEYS.AUTH_TOKEN, newToken)
  if (newRefreshToken) {
    StorageManager.set(STORAGE_KEYS.AUTH_REFRESH_TOKEN, newRefreshToken)
  }
  return newToken
}
// ----------------------------------------------------------------------

// 请求拦截器
api.interceptors.request.use(
  (config: CustomAxiosRequestConfig) => {
    // 添加时间戳防止缓存
    if (config.method?.toUpperCase() === 'GET') {
      config.params = {
        ...config.params,
        _t: Date.now()
      }
      // 默认对 GET 开启低次数自动重试（不影响 401；4xx 不重试）
      if (config.retry === undefined) {
        config.retry = true
        config.retryCount = config.retryCount ?? 2
        config.retryDelay = config.retryDelay ?? 800
      }
    }

    // 添加认证Token（统一从 StorageManager 读取）
    const token = StorageManager.get<string>(STORAGE_KEYS.AUTH_TOKEN)
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 显示加载状态
    if (config.showLoading !== false) {
      // 这里可以触发全局loading状态
      console.log('Request started:', config.url)
    }

    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // 隐藏加载状态
    if ((response.config as CustomAxiosRequestConfig).showLoading !== false) {
      console.log('Request completed:', response.config.url)
    }

    // 处理业务错误
    const { data } = response
    if (data && typeof data === 'object') {
      // 如果响应包含success字段且为false，视为业务错误
      const maybe = data as MaybeApiResponseShape
      if (Object.prototype.hasOwnProperty.call(maybe, 'success') && maybe.success === false) {
        const message = getMessage()
        message.error(maybe.message || '请求失败')
        return Promise.reject(new Error(maybe.message || '请求失败'))
      }
    }

    return response
  },
  async (err: unknown) => {
    // 隐藏加载状态
    const cfg = (err as AxiosErrorLike)?.config
    if (cfg?.showLoading !== false) {
      console.log('Request failed:', cfg?.url)
    }

    const config = (err as AxiosErrorLike)?.config as CustomAxiosRequestConfig

    // 优先处理 401：尝试刷新 Token（避免与重试机制冲突）
    if ((err as AxiosErrorLike)?.response && (err as AxiosErrorLike).response!.status === 401) {
      const originalRequest = config

      // 避免对刷新接口自身或已重放过的请求再次处理
      const isRefreshUrl = (originalRequest.url || '').includes(AUTH_ENDPOINTS.REFRESH_TOKEN)
      if (!originalRequest._retry && !isRefreshUrl) {
        originalRequest._retry = true

        try {
          if (isRefreshing) {
            // 正在刷新：将请求加入队列，等刷新完成后重放
            return new Promise((resolve) => {
              subscribeTokenRefresh((newToken: string) => {
                if (originalRequest.headers) {
                  originalRequest.headers.Authorization = `Bearer ${newToken}`
                }
                resolve(api(originalRequest))
              })
            })
          }

          isRefreshing = true
          const newToken = await refreshAccessToken()
          isRefreshing = false
          onTokenRefreshed(newToken)

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`
          }
          return api(originalRequest)
        } catch (refreshError) {
          isRefreshing = false
          refreshSubscribers = []
          const message = getMessage()
          message.error('登录已过期，请重新登录')
          // 清理本地令牌并跳转登录
          try {
            StorageManager.remove(STORAGE_KEYS.AUTH_TOKEN)
            StorageManager.remove(STORAGE_KEYS.AUTH_REFRESH_TOKEN)
          } catch {
            // noop
          }
          window.location.href = '/login'
          return Promise.reject(refreshError)
        }
      }
    }

    // 处理重试逻辑（仅对网络错误或 5xx 等生效，401 已在上方处理）
    if (config?.retry && config?.retryCount && config.retryCount > 0) {
      try {
        return await retryRequest(config, config.retryCount, config.retryDelay || 1000)
      } catch (retryError) {
        // 重试失败，继续处理错误
        return Promise.reject(retryError)
      }
    }

    // 处理HTTP错误
    const message = getMessage()
    const axErr = err as AxiosErrorLike
    if (axErr.response) {
      const { status, data } = axErr.response

      switch (status) {
        case 401:
          // 已在上方处理，这里兜底提示
          message.error('未授权，请重新登录')
          break
        case 403:
          message.error('权限不足')
          break
        case 404:
          message.error('请求的资源不存在')
          break
        case 500:
          message.error('服务器内部错误')
          break
        default:
          message.error(data?.message || `请求失败 (${status})`)
      }
    } else if (axErr.request) {
      // 网络错误
      message.error('网络错误，请检查网络连接')
    } else {
      // 其他错误
      message.error('请求配置错误')
    }

    return Promise.reject(err)
  }
)

export default api 