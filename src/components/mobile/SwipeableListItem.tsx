import React, { useState } from 'react'
import { List, Button, message, Modal } from 'antd'
import { DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons'
import useSwipeDelete from '../../hooks/useSwipeDelete'

interface SwipeableListItemProps<T> {
  item: T
  onDelete: (item: T) => void | Promise<void>
  onEdit?: (item: T) => void
  renderContent: (item: T) => React.ReactNode
  threshold?: number
  className?: string
  style?: React.CSSProperties
}

const SwipeableListItem = <T,>({
  item,
  onDelete,
  onEdit,
  renderContent,
  threshold = 80,
  className,
  style
}: SwipeableListItemProps<T>) => {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await onDelete(item)
      message.success('删除成功')
      setShowDeleteModal(false)
    } catch (error) {
      message.error('删除失败')
    } finally {
      setIsDeleting(false)
    }
  }

  const {
    isSwiped,
    swipeDistance,
    startSwipe,
    moveSwipe,
    endSwipe,
    resetSwipe,
  } = useSwipeDelete({
    threshold,
    onDelete: () => {
      // 不直接删除，而是显示确认弹窗
      setShowDeleteModal(true)
    }
  })

  const maxSwipeDistance = 120
  const swipeProgress = Math.min(swipeDistance / maxSwipeDistance, 1)
  const translateX = isSwiped ? -maxSwipeDistance : -swipeDistance

  // 阻止事件冒泡，确保每个列表项独立处理触摸事件
  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation()
    startSwipe(e)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    e.stopPropagation()
    moveSwipe(e)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.stopPropagation()
    endSwipe(e)
  }

  return (
    <>
      <div
        className={className}
        style={{
          position: 'relative',
          overflow: 'hidden',
          ...style
        }}
      >
        {/* 删除按钮背景 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: maxSwipeDistance,
            background: 'linear-gradient(90deg, transparent, #ff4d4f)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
            transform: `translateX(${maxSwipeDistance - Math.abs(translateX)}px)`,
            transition: isSwiped ? 'transform 0.3s ease' : 'none'
          }}
        >
          <Button
            type="primary"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              setShowDeleteModal(true)
            }}
            style={{
              opacity: swipeProgress,
              transition: 'opacity 0.3s ease'
            }}
          >
            删除
          </Button>
        </div>

        {/* 主要内容 */}
        <div
          style={{
            transform: `translateX(${translateX}px)`,
            transition: isSwiped ? 'transform 0.3s ease' : 'none',
            background: '#fff',
            position: 'relative',
            zIndex: 2
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <List.Item
            style={{
              padding: '16px',
              borderBottom: '1px solid #f0f0f0',
              cursor: 'pointer',
              userSelect: 'none',
              touchAction: 'pan-y'
            }}
            onClick={(e) => {
              e.stopPropagation()
              if (isSwiped) {
                // 如果已经滑动，点击内容区域重置滑动状态
                resetSwipe()
              } else if (onEdit) {
                onEdit(item)
              }
            }}
          >
            <div style={{ width: '100%' }}>
              {renderContent(item)}
            </div>
          </List.Item>
        </div>
      </div>

      {/* 删除确认弹窗 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ExclamationCircleOutlined style={{ color: '#faad14', fontSize: '18px' }} />
            <span>确认删除</span>
          </div>
        }
        open={showDeleteModal}
        onOk={handleDelete}
        onCancel={() => {
          setShowDeleteModal(false)
          resetSwipe()
        }}
        confirmLoading={isDeleting}
        okText="确认删除"
        cancelText="取消"
        okButtonProps={{ danger: true }}
        centered
        width={300}
      >
        <div style={{ padding: '16px 0' }}>
          <p>确定要删除这个项目吗？</p>
          <p style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
            此操作不可撤销
          </p>
        </div>
      </Modal>
    </>
  )
}

export default SwipeableListItem 