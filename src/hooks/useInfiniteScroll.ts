import { useState, useRef, useCallback, useEffect } from 'react'

interface UseInfiniteScrollOptions {
  onLoadMore?: () => Promise<void>
  threshold?: number // 触发加载的距离阈值
  hasMore?: boolean // 是否还有更多数据
  loading?: boolean // 是否正在加载
}

interface UseInfiniteScrollReturn {
  isLoading: boolean
  hasMore: boolean
  loadMore: () => Promise<void>
  setHasMore: (hasMore: boolean) => void
  setLoading: (loading: boolean) => void
}

const useInfiniteScroll = (options: UseInfiniteScrollOptions = {}): UseInfiniteScrollReturn => {
  const {
    onLoadMore,
    threshold = 100,
    hasMore: initialHasMore = true,
    loading: initialLoading = false
  } = options

  const [isLoading, setIsLoading] = useState(initialLoading)
  const [hasMore, setHasMore] = useState(initialHasMore)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore || !onLoadMore) return

    try {
      setIsLoading(true)
      await onLoadMore()
    } catch (error) {
      console.error('Failed to load more:', error)
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, hasMore, onLoadMore])

  // 创建 Intersection Observer
  useEffect(() => {
    if (!sentinelRef.current) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && hasMore && !isLoading) {
            loadMore()
          }
        })
      },
      {
        rootMargin: `${threshold}px`,
        threshold: 0.1
      }
    )

    observerRef.current.observe(sentinelRef.current)

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [hasMore, isLoading, threshold, loadMore])

  // 手动设置状态
  const setHasMoreState = useCallback((newHasMore: boolean) => {
    setHasMore(newHasMore)
  }, [])

  const setLoadingState = useCallback((newLoading: boolean) => {
    setIsLoading(newLoading)
  }, [])

  return {
    isLoading,
    hasMore,
    loadMore,
    setHasMore: setHasMoreState,
    setLoading: setLoadingState
  }
}

export default useInfiniteScroll 