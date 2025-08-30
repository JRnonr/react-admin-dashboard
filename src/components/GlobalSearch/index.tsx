import React, { useState, useEffect, useRef } from 'react'
import { Input, List, Card, Typography, Space, Tag, Avatar, Button } from 'antd'
import { SearchOutlined, UserOutlined, FileTextOutlined, ClockCircleOutlined, TeamOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { debounce } from 'lodash'
import styles from './styles.module.css'

const { Text } = Typography
const { Search } = Input

interface SearchResult {
  id: string
  type: 'employee' | 'document' | 'attendance' | 'workflow'
  title: string
  description: string
  avatar?: string
  tags: string[]
  path: string
  relevance: number
}

const GlobalSearch: React.FC = () => {
  const [searchValue, setSearchValue] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const navigate = useNavigate()
  const searchRef = useRef<HTMLDivElement>(null)

  // 模拟搜索数据
  const mockData: SearchResult[] = [
    {
      id: '1',
      type: 'employee',
      title: '张三',
      description: '前端工程师 - 技术部',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
      tags: ['技术部', '前端', '工程师'],
      path: '/employee',
      relevance: 0.95
    },
    {
      id: '2',
      type: 'employee',
      title: '李四',
      description: '产品经理 - 产品部',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
      tags: ['产品部', '产品经理'],
      path: '/employee',
      relevance: 0.92
    },
    {
      id: '3',
      type: 'document',
      title: '员工手册.pdf',
      description: '公司员工手册文档',
      tags: ['文档', '手册'],
      path: '/document',
      relevance: 0.88
    },
    {
      id: '4',
      type: 'attendance',
      title: '考勤记录',
      description: '张三的考勤记录',
      tags: ['考勤', '记录'],
      path: '/attendance',
      relevance: 0.85
    },
    {
      id: '5',
      type: 'workflow',
      title: '请假审批流程',
      description: '员工请假申请审批流程',
      tags: ['工作流', '审批', '请假'],
      path: '/workflow',
      relevance: 0.82
    }
  ]

  // 防抖搜索
  const debouncedSearch = useRef(
    debounce((query: string) => {
      if (!query.trim()) {
        setResults([])
        setIsLoading(false)
        return
      }

      // 模拟搜索延迟
      setTimeout(() => {
        const filteredResults = mockData.filter(item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        ).sort((a, b) => b.relevance - a.relevance)

        setResults(filteredResults)
        setIsLoading(false)
      }, 300)
    }, 300)
  ).current

  useEffect(() => {
    if (searchValue) {
      setIsLoading(true)
      debouncedSearch(searchValue)
    } else {
      setResults([])
    }
  }, [searchValue, debouncedSearch])

  // 点击外部关闭搜索结果
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = (value: string) => {
    setSearchValue(value)
    setShowResults(true)
    
    // 添加到搜索历史
    if (value.trim() && !searchHistory.includes(value.trim())) {
      setSearchHistory(prev => [value.trim(), ...prev.slice(0, 9)])
    }
  }

  const handleResultClick = (result: SearchResult) => {
    navigate(result.path)
    setShowResults(false)
    setSearchValue('')
  }

  const handleHistoryClick = (historyItem: string) => {
    setSearchValue(historyItem)
    setShowResults(true)
  }

  const clearHistory = () => {
    setSearchHistory([])
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'employee':
        return <UserOutlined style={{ color: '#1890ff' }} />
      case 'document':
        return <FileTextOutlined style={{ color: '#52c41a' }} />
      case 'attendance':
        return <ClockCircleOutlined style={{ color: '#faad14' }} />
      case 'workflow':
        return <TeamOutlined style={{ color: '#722ed1' }} />
      default:
        return <SearchOutlined />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'employee':
        return '员工'
      case 'document':
        return '文档'
      case 'attendance':
        return '考勤'
      case 'workflow':
        return '工作流'
      default:
        return '其他'
    }
  }

  const renderSearchResults = () => (
    <Card 
      className={styles.searchResultsCard}
      title={
        <Space>
          <SearchOutlined />
          <span>搜索结果 ({results.length})</span>
        </Space>
      }
    >
      <List
        dataSource={results}
        renderItem={(item) => (
          <List.Item 
            className={styles.searchResultItem}
            onClick={() => handleResultClick(item)}
            style={{ cursor: 'pointer' }}
          >
            <List.Item.Meta
              avatar={
                <Avatar 
                  size={40} 
                  src={item.avatar}
                  icon={getTypeIcon(item.type)}
                />
              }
              title={
                <Space>
                  <Text strong>{item.title}</Text>
                  <Tag color="blue">{getTypeLabel(item.type)}</Tag>
                </Space>
              }
              description={
                <div>
                  <Text type="secondary">{item.description}</Text>
                  <div style={{ marginTop: 4 }}>
                    {item.tags.map((tag, index) => (
                      <Tag key={index} style={{ marginRight: 4 }}>
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  )

  const renderSearchHistory = () => (
    <Card 
      className={styles.searchHistoryCard}
      title={
        <Space>
          <ClockCircleOutlined />
          <span>搜索历史</span>
          <Button size="small" type="text" onClick={clearHistory}>
            清空
          </Button>
        </Space>
      }
    >
      <List
        dataSource={searchHistory}
        renderItem={(historyItem) => (
          <List.Item 
            className={styles.historyItem}
            onClick={() => handleHistoryClick(historyItem)}
            style={{ cursor: 'pointer' }}
          >
            <List.Item.Meta
              avatar={<ClockCircleOutlined style={{ color: '#1890ff' }} />}
              title={<Text>{historyItem}</Text>}
            />
          </List.Item>
        )}
      />
    </Card>
  )

  return (
    <div ref={searchRef} className={styles.globalSearchContainer}>
      <Search
        placeholder="搜索员工、文档、考勤记录..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onSearch={handleSearch}
        onFocus={() => setShowResults(true)}
        style={{ width: '100%' }}
        loading={isLoading}
        size="large"
      />
      {showResults && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 1000 }}>
          {results.length > 0 ? renderSearchResults() : searchHistory.length > 0 ? renderSearchHistory() : null}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch 