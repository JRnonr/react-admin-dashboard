import { useState, useCallback } from 'react'

interface UseSwipeDeleteOptions {
  threshold?: number // 触发删除的滑动距离阈值
  onDelete?: () => void // 删除回调函数
  onCancel?: () => void // 取消删除回调函数
}

interface UseSwipeDeleteReturn {
  isSwiped: boolean
  swipeDistance: number
  startSwipe: (e: React.TouchEvent | TouchEvent) => void
  moveSwipe: (e: React.TouchEvent | TouchEvent) => void
  endSwipe: (e: React.TouchEvent | TouchEvent) => void
  resetSwipe: () => void
  confirmDelete: () => void
}

const useSwipeDelete = (options: UseSwipeDeleteOptions = {}): UseSwipeDeleteReturn => {
  const {
    threshold = 80,
    onDelete,
  } = options

  const [isSwiped, setIsSwiped] = useState(false)
  const [swipeDistance, setSwipeDistance] = useState(0)
  const [startX, setStartX] = useState(0)
  const [startY, setStartY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isHorizontalSwipe, setIsHorizontalSwipe] = useState(false)

  const resetSwipe = useCallback(() => {
    setIsSwiped(false)
    setSwipeDistance(0)
    setIsDragging(false)
    setIsHorizontalSwipe(false)
  }, [])

  const startSwipe = useCallback((e: React.TouchEvent | TouchEvent) => {
    const touch = e.touches[0]
    setStartX(touch.clientX)
    setStartY(touch.clientY)
    setIsDragging(true)
    setIsHorizontalSwipe(false)
  }, [])

  const moveSwipe = useCallback((e: React.TouchEvent | TouchEvent) => {
    if (!isDragging) return

    const touch = e.touches[0]
    const deltaX = touch.clientX - startX
    const deltaY = touch.clientY - startY

    // 判断是否为水平滑动
    if (!isHorizontalSwipe && Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
      setIsHorizontalSwipe(true)
    }

    // 只处理水平滑动
    if (isHorizontalSwipe && deltaX < 0) {
      const distance = Math.abs(deltaX)
      setSwipeDistance(distance)
      
      // 如果滑动距离超过阈值，标记为已滑动
      if (distance >= threshold) {
        setIsSwiped(true)
      }
    }
  }, [isDragging, startX, startY, isHorizontalSwipe, threshold])

  const endSwipe = useCallback((_e: React.TouchEvent | TouchEvent) => {
    void _e
    if (!isDragging) return

    setIsDragging(false)

    // 如果滑动距离不够，重置状态
    if (swipeDistance < threshold) {
      resetSwipe()
    }
    // 如果滑动距离足够，保持滑动状态，显示删除按钮
  }, [isDragging, swipeDistance, threshold, resetSwipe])

  const confirmDelete = useCallback(() => {
    onDelete?.()
    resetSwipe()
  }, [onDelete, resetSwipe])

  return {
    isSwiped,
    swipeDistance,
    startSwipe,
    moveSwipe,
    endSwipe,
    resetSwipe,
    confirmDelete
  }
}

export default useSwipeDelete 