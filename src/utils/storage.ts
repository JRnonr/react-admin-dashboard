// 存储键名前缀
export const STORAGE_PREFIX = 'react_admin_'

// 存储工具类
export class StorageManager {
  /**
   * 设置存储项
   * @param key 键名
   * @param value 值
   * @param expire 过期时间（毫秒），可选
   */
  static set<T>(key: string, value: T, expire?: number): void {
    try {
      const data = {
        value,
        timestamp: Date.now(),
        expire: expire ? Date.now() + expire : null
      }
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data))
    } catch (error) {
      console.error('Storage set error:', error)
    }
  }

  /**
   * 获取存储项
   * @param key 键名
   * @param defaultValue 默认值
   */
  static get<T>(key: string, defaultValue?: T): T | null {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key)
      if (!item) return defaultValue || null

      const data = JSON.parse(item)
      
      // 检查是否过期
      if (data.expire && Date.now() > data.expire) {
        this.remove(key)
        return defaultValue || null
      }

      return data.value
    } catch (error) {
      console.error('Storage get error:', error)
      return defaultValue || null
    }
  }

  /**
   * 删除存储项
   * @param key 键名
   */
  static remove(key: string): void {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key)
    } catch (error) {
      console.error('Storage remove error:', error)
    }
  }

  /**
   * 清空所有存储
   */
  static clear(): void {
    try {
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('Storage clear error:', error)
    }
  }

  /**
   * 检查存储项是否存在
   * @param key 键名
   */
  static has(key: string): boolean {
    try {
      return localStorage.getItem(STORAGE_PREFIX + key) !== null
    } catch (error) {
      return false
    }
  }

  /**
   * 获取存储项大小（字节）
   * @param key 键名
   */
  static size(key: string): number {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key)
      return item ? new Blob([item]).size : 0
    } catch (error) {
      return 0
    }
  }

  /**
   * 获取所有存储键名
   */
  static keys(): string[] {
    try {
      const keys = Object.keys(localStorage)
      return keys
        .filter(key => key.startsWith(STORAGE_PREFIX))
        .map(key => key.replace(STORAGE_PREFIX, ''))
    } catch (error) {
      return []
    }
  }
}

// 预定义的存储键名
export const STORAGE_KEYS = {
  // 认证相关
  AUTH_TOKEN: 'auth_token',
  AUTH_REFRESH_TOKEN: 'auth_refresh_token',
  AUTH_USER: 'auth_user',
  
  // 记住账号密码
  REMEMBERED_USERNAME: 'remembered_username',
  REMEMBERED_PASSWORD: 'remembered_password',
  
  // 主题配置
  THEME_ALGORITHM: 'theme_algorithm',
  THEME_PRIMARY_COLOR: 'theme_primary_color',
  
  // 用户偏好
  USER_PREFERENCES: 'user_preferences',
} as const 