import { useState, useRef, useCallback, useEffect } from 'react'

interface UsePullToRefreshOptions {
  onRefresh?: () => Promise<void>
  threshold?: number // 触发刷新的下拉距离
  maxDistance?: number // 最大下拉距离
  resistance?: number // 阻力系数
}

interface UsePullToRefreshReturn {
  isRefreshing: boolean
  pullDistance: number
  pullProgress: number
  startPull: (e: React.TouchEvent | TouchEvent) => void
  movePull: (e: React.TouchEvent | TouchEvent) => void
  endPull: (e: React.TouchEvent | TouchEvent) => void
  triggerRefresh: () => void
}

const usePullToRefresh = (options: UsePullToRefreshOptions = {}): UsePullToRefreshReturn => {
  const {
    onRefresh,
    threshold = 80,
    maxDistance = 120,
    resistance = 0.6
  } = options

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)
  const [isPulling, setIsPulling] = useState(false)
  const startY = useRef<number>(0)
  const currentY = useRef<number>(0)
  const isAtTop = useRef<boolean>(false)

  const pullProgress = Math.min(pullDistance / threshold, 1)

  const checkIfAtTop = useCallback((element: HTMLElement) => {
    return element.scrollTop === 0
  }, [])

  const startPull = useCallback((e: React.TouchEvent | TouchEvent) => {
    const touch = e.touches[0]
    const target = e.target as HTMLElement
    const scrollableElement = target.closest('[data-scrollable]') || document.documentElement

    // 检查是否在顶部
    isAtTop.current = checkIfAtTop(scrollableElement as HTMLElement)

    if (isAtTop.current) {
      startY.current = touch.clientY
      currentY.current = touch.clientY
      setIsPulling(true)
      setPullDistance(0)
    }
  }, [checkIfAtTop])

  const movePull = useCallback((e: React.TouchEvent | TouchEvent) => {
    if (!isPulling || !isAtTop.current) return

    const touch = e.touches[0]
    const deltaY = touch.clientY - startY.current

    // 只处理向下滑动
    if (deltaY > 0) {
      // 应用阻力
      const resistedDistance = deltaY * resistance
      const clampedDistance = Math.min(resistedDistance, maxDistance)
      
      setPullDistance(clampedDistance)
      currentY.current = touch.clientY
    }
  }, [isPulling, resistance, maxDistance])

  const endPull = useCallback(async (_e: React.TouchEvent | TouchEvent) => {
    void _e
    if (!isPulling) return

    setIsPulling(false)

    // 如果下拉距离超过阈值，触发刷新
    if (pullDistance >= threshold && onRefresh) {
      setIsRefreshing(true)
      try {
        await onRefresh()
      } finally {
        setIsRefreshing(false)
      }
    }

    // 重置下拉距离
    setPullDistance(0)
  }, [isPulling, pullDistance, threshold, onRefresh])

  const triggerRefresh = useCallback(async () => {
    if (onRefresh && !isRefreshing) {
      setIsRefreshing(true)
      try {
        await onRefresh()
      } finally {
        setIsRefreshing(false)
      }
    }
  }, [onRefresh, isRefreshing])

  // 监听触摸事件
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => startPull(e)
    const handleTouchMove = (e: TouchEvent) => movePull(e)
    const handleTouchEnd = (e: TouchEvent) => endPull(e)

    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    document.addEventListener('touchmove', handleTouchMove, { passive: false })
    document.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [startPull, movePull, endPull])

  return {
    isRefreshing,
    pullDistance,
    pullProgress,
    startPull,
    movePull,
    endPull,
    triggerRefresh
  }
}

export default usePullToRefresh 