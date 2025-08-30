import { useEffect } from 'react'
import useOfflineStore from '../store/offline'

const useOffline = () => {
  const { isOnline, setIsOnline, syncPendingActions } = useOfflineStore()

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      // 网络恢复时同步待处理的操作
      syncPendingActions()
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [setIsOnline, syncPendingActions])

  return { isOnline }
}

export default useOffline 