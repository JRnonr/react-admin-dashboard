import React from 'react'
import { Card, Row, Col, Statistic, Progress } from 'antd'
import { AttendanceStats as StatsType } from '../types'

interface AttendanceStatsProps {
  stats: StatsType
}

const AttendanceStats: React.FC<AttendanceStatsProps> = ({ stats }) => {
  const attendanceRate = Math.round((stats.presentDays / stats.totalDays) * 100)

  return (
    <div>
      <Row gutter={16}>
        <Col span={8}>
          <Card title="出勤率">
            <Progress 
              type="circle" 
              percent={attendanceRate} 
              format={percent => `${percent}%`}
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <Statistic
                title="出勤天数"
                value={stats.presentDays}
                suffix={`/ ${stats.totalDays}天`}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="考勤详情">
            <Statistic
              title="正常出勤"
              value={stats.presentDays}
              suffix="天"
              valueStyle={{ color: '#3f8600' }}
            />
            <Statistic
              title="迟到"
              value={stats.lateDays}
              suffix="天"
              valueStyle={{ color: '#faad14' }}
            />
            <Statistic
              title="早退"
              value={stats.earlyLeaveDays}
              suffix="天"
              valueStyle={{ color: '#1890ff' }}
            />
            <Statistic
              title="缺勤"
              value={stats.absentDays}
              suffix="天"
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="工时统计">
            <Statistic
              title="平均工时"
              value={stats.averageWorkHours}
              suffix="小时/天"
              valueStyle={{ color: '#1890ff' }}
            />
            <Statistic
              title="总加班时长"
              value={stats.totalOvertimeHours}
              suffix="小时"
              valueStyle={{ color: '#cf1322' }}
            />
            <Statistic
              title="请假天数"
              value={stats.leaveDays}
              suffix="天"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default AttendanceStats