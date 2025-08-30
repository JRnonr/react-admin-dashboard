/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from 'react'
import { Card, List, Button, Space, Typography, Spin, message } from 'antd'
import { 
  ReloadOutlined, 
  UpOutlined,
  EditOutlined
} from '@ant-design/icons'
import SwipeableListItem from './SwipeableListItem'
import usePullToRefresh from '../../hooks/usePullToRefresh'
import useInfiniteScroll from '../../hooks/useInfiniteScroll'

const { Title } = Typography

interface DemoItem {
  id: string
  title: string
  description: string
  timestamp: string
}

const GestureDemo: React.FC = () => {
  const [items, setItems] = useState<DemoItem[]>([])
  const [longPressedItem] = useState<string | null>(null)

  // 生成演示数据
  const generateItems = (count: number): DemoItem[] => {
    return Array.from({ length: count }, (_, index) => ({
      id: `item-${Date.now()}-${index}`,
      title: `演示项目 ${items.length + index + 1}`,
      description: `这是一个用于演示手势操作的示例项目，包含滑动删除、长按操作等功能。`,
      timestamp: new Date().toLocaleString()
    }))
  }

  // 初始化数据
  React.useEffect(() => {
    setItems(generateItems(10))
  }, [])

  // 下拉刷新
  const handleRefresh = async () => {
    message.loading('正在刷新...', 1)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setItems(generateItems(10))
    message.success('刷新完成')
  }

  const {
    isRefreshing,
    pullDistance,
  } = usePullToRefresh({
    onRefresh: handleRefresh
  })

  // 上拉加载更多
  const handleLoadMore = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const newItems = generateItems(5)
    setItems(prev => [...prev, ...newItems])
  }

  const {
    isLoading: isLoadingMore,
    hasMore,
  } = useInfiniteScroll({
    onLoadMore: handleLoadMore,
    hasMore: items.length < 50 // 最多50个项目
  })

  // 删除项目
  const handleDelete = async (item: DemoItem) => {
    setItems(prev => prev.filter(i => i.id !== item.id))
    return Promise.resolve()
  }

  // 编辑项目
  const handleEdit = (item: DemoItem) => {
    message.info(`编辑项目: ${item.title}`)
  }

  // 长按操作
  // 保留示例位，后续如需长按功能可启用
  // const handleLongPress = (item: DemoItem) => {
  //   setLongPressedItem(item.id)
  //   message.info(`长按了项目: ${item.title}`)
  // }

  // const handleLongPressRelease = () => {
  //   setLongPressedItem(null)
  // }

  // 渲染列表项内容
  const renderItemContent = (item: DemoItem) => {
    const isLongPressed = longPressedItem === item.id

    return (
      <div style={{ width: '100%' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          backgroundColor: isLongPressed ? '#e6f7ff' : 'transparent',
          padding: '8px',
          borderRadius: '4px',
          transition: 'background-color 0.3s ease'
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ 
              fontSize: '16px', 
              fontWeight: 'bold',
              color: isLongPressed ? '#1890ff' : '#333'
            }}>
              {item.title}
            </div>
            <div style={{ 
              fontSize: '14px', 
              color: '#666', 
              marginTop: '4px',
              lineHeight: '1.4'
            }}>
              {item.description}
            </div>
            <div style={{ 
              fontSize: '12px', 
              color: '#999', 
              marginTop: '8px' 
            }}>
              {item.timestamp}
            </div>
          </div>
          <Space direction="vertical" size="small">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                handleEdit(item)
              }}
            />
          </Space>
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: '16px' }}>
      <Title level={4}>手势操作演示</Title>
      
      {/* 下拉刷新指示器 */}
      {pullDistance > 0 && (
        <div style={{
          position: 'fixed',
          top: '60px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <ReloadOutlined spin={isRefreshing} />
          {isRefreshing ? '正在刷新...' : '下拉刷新'}
        </div>
      )}

      {/* 操作说明 */}
      <Card size="small" style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', color: '#666' }}>
          <div style={{ marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
            手势操作说明：
          </div>
          <div style={{ marginBottom: '4px' }}>
            • <strong>滑动删除</strong>: 向左滑动列表项，点击右侧删除按钮并确认
          </div>
          <div style={{ marginBottom: '4px' }}>
            • <strong>长按操作</strong>: 长按列表项可触发特殊操作（背景变蓝）
          </div>
          <div style={{ marginBottom: '4px' }}>
            • <strong>下拉刷新</strong>: 在顶部下拉可刷新数据
          </div>
          <div style={{ marginBottom: '4px' }}>
            • <strong>上拉加载</strong>: 滚动到底部自动加载更多
          </div>
          <div style={{ marginTop: '8px', fontSize: '12px', color: '#999' }}>
            提示：滑动后点击内容区域可取消滑动状态
          </div>
        </div>
      </Card>

      {/* 列表 */}
      <div data-scrollable style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}>
        <List
          dataSource={items}
          renderItem={(item) => (
            <SwipeableListItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onEdit={handleEdit}
              renderContent={renderItemContent}
              threshold={80}
            />
          )}
        />

        {/* 加载更多指示器 */}
        {isLoadingMore && (
          <div style={{ 
            textAlign: 'center', 
            padding: '20px',
            color: '#666'
          }}>
            <Spin size="small" />
            <span style={{ marginLeft: '8px' }}>加载更多...</span>
          </div>
        )}

        {/* 没有更多数据 */}
        {!hasMore && items.length > 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '20px',
            color: '#999',
            fontSize: '14px'
          }}>
            没有更多数据了
          </div>
        )}
      </div>

      {/* 操作按钮 */}
      <div style={{ 
        position: 'fixed', 
        bottom: '80px', 
        right: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <Button
          type="primary"
          shape="circle"
          icon={<ReloadOutlined />}
          onClick={handleRefresh}
          loading={isRefreshing}
          title="刷新"
        />
        <Button
          shape="circle"
          icon={<UpOutlined />}
          onClick={() => {
            const scrollable = document.querySelector('[data-scrollable]')
            if (scrollable) {
              scrollable.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          title="回到顶部"
        />
      </div>
    </div>
  )
}

export default GestureDemo 