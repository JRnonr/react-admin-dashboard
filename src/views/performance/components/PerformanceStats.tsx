import React from 'react'
import { Card, Row, Col, Statistic, Progress, List, Avatar } from 'antd'
import { 
  TrophyOutlined, 
  UserOutlined, 
  CheckCircleOutlined,
  ClockCircleOutlined,
  BarChartOutlined
} from '@ant-design/icons'
import { PerformanceStats as StatsType } from '../types'

//

const PerformanceStats: React.FC = () => {
  const stats: StatsType = {
    totalRecords: 156,
    completedRecords: 142,
    pendingRecords: 14,
    averageScore: 85.6,
    scoreDistribution: {
      A: 25,
      B: 68,
      C: 45,
      D: 12,
      E: 6
    },
    topPerformers: [
      { employeeName: '张三', score: 95, level: 'A' },
      { employeeName: '李四', score: 92, level: 'A' },
      { employeeName: '王五', score: 89, level: 'B' },
      { employeeName: '赵六', score: 87, level: 'B' },
      { employeeName: '钱七', score: 85, level: 'B' }
    ],
    departmentStats: [
      { departmentName: '技术部', averageScore: 87.2, recordCount: 45 },
      { departmentName: '产品部', averageScore: 84.5, recordCount: 32 },
      { departmentName: '运营部', averageScore: 82.8, recordCount: 28 },
      { departmentName: '人事部', averageScore: 86.1, recordCount: 15 }
    ]
  }

  const totalDistribution = Object.values(stats.scoreDistribution).reduce((a, b) => a + b, 0)

  return (
    <div>
      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总考核记录"
              value={stats.totalRecords}
              prefix={<BarChartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="已完成考核"
              value={stats.completedRecords}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="待完成考核"
              value={stats.pendingRecords}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均分数"
              value={stats.averageScore}
              suffix="分"
              prefix={<TrophyOutlined />}
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        {/* 绩效等级分布 */}
        <Col span={12}>
          <Card title="绩效等级分布" style={{ marginBottom: 16 }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>A级 (优秀)</span>
                <span>{stats.scoreDistribution.A}人</span>
              </div>
              <Progress 
                percent={Math.round((stats.scoreDistribution.A / totalDistribution) * 100)} 
                strokeColor="#52c41a"
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>B级 (良好)</span>
                <span>{stats.scoreDistribution.B}人</span>
              </div>
              <Progress 
                percent={Math.round((stats.scoreDistribution.B / totalDistribution) * 100)} 
                strokeColor="#1890ff"
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>C级 (合格)</span>
                <span>{stats.scoreDistribution.C}人</span>
              </div>
              <Progress 
                percent={Math.round((stats.scoreDistribution.C / totalDistribution) * 100)} 
                strokeColor="#faad14"
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>D级 (需改进)</span>
                <span>{stats.scoreDistribution.D}人</span>
              </div>
              <Progress 
                percent={Math.round((stats.scoreDistribution.D / totalDistribution) * 100)} 
                strokeColor="#ff4d4f"
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>E级 (不合格)</span>
                <span>{stats.scoreDistribution.E}人</span>
              </div>
              <Progress 
                percent={Math.round((stats.scoreDistribution.E / totalDistribution) * 100)} 
                strokeColor="#ff7875"
              />
            </div>
          </Card>
        </Col>

        {/* 部门统计 */}
        <Col span={12}>
          <Card title="部门绩效统计" style={{ marginBottom: 16 }}>
            <List
              dataSource={stats.departmentStats}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={item.departmentName}
                    description={`${item.recordCount}人参与考核`}
                  />
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1890ff' }}>
                      {item.averageScore}分
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      平均分
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* 优秀员工 */}
      <Card title="优秀员工榜">
        <List
          dataSource={stats.topPerformers}
          renderItem={(item, index) => (
            <List.Item>
              <List.Item.Meta
                avatar={
                  <Avatar 
                    style={{ 
                      backgroundColor: index < 3 ? '#f5222d' : '#1890ff',
                      color: 'white'
                    }}
                  >
                    {index + 1}
                  </Avatar>
                }
                title={item.employeeName}
                description={`绩效等级：${item.level}`}
              />
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
                {item.score}分
              </div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  )
}

export default PerformanceStats 