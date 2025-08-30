/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react'
import { App, Card, Tabs, Button } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { usePermission } from '../../permissions/usePermission'
import AttendanceList from './components/AttendanceList'
import AttendanceStats from './components/AttendanceStats'
import AttendanceForm from './components/AttendanceForm'
import LeaveRequestList from './components/LeaveRequestList'
import LeaveRequestForm from './components/LeaveRequestForm'
import { AttendanceRecord, LeaveRequest, AttendanceStats as StatsType, AttendanceFormData, LeaveRequestFormData } from './types'
import { get, post, put, del } from '../../api/request'
import PageHeader from '../../components/PageHeader'

const AttendanceManagement: React.FC = () => {
  const { message: antMessage } = App.useApp()
  const { hasPermission } = usePermission()
  const [activeTab, setActiveTab] = useState('records')
  const [loading, setLoading] = useState(false)
  
  // 考勤记录数据
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([])
  const [attendanceStats, setAttendanceStats] = useState<StatsType>({
    totalDays: 0,
    presentDays: 0,
    absentDays: 0,
    lateDays: 0,
    earlyLeaveDays: 0,
    leaveDays: 0,
    averageWorkHours: 0,
    totalOvertimeHours: 0
  })

  const [isAttendanceFormVisible, setIsAttendanceFormVisible] = useState(false)
  const [isLeaveFormVisible, setIsLeaveFormVisible] = useState(false)
  const [editingAttendance, setEditingAttendance] = useState<AttendanceRecord | null>(null)
  const [editingLeaveRequest, setEditingLeaveRequest] = useState<LeaveRequest | null>(null)

  // 获取考勤记录
  const fetchAttendanceRecords = async () => {
    setLoading(true)
    try {
      const { data } = await get<AttendanceRecord[]>('/attendance')
      setAttendanceRecords(data || [])
    } catch (error) {
      antMessage.error('获取考勤记录失败')
    } finally {
      setLoading(false)
    }
  }

  // 获取请假申请
  const fetchLeaveRequests = async () => {
    try {
      const { data } = await get<LeaveRequest[]>('/leave-requests')
      setLeaveRequests(data || [])
    } catch (error) {
      antMessage.error('获取请假申请失败')
    }
  }

  // 获取考勤统计
  const fetchAttendanceStats = async () => {
    try {
      // 计算考勤统计
      const { data: attendanceData } = await get<AttendanceRecord[]>('/attendance')
      const records = attendanceData || []
      
      const totalDays = records.length
      const presentDays = records.filter((item) => item.status === 'normal').length
      const absentDays = 0 // 需要根据实际业务逻辑计算
      const lateDays = records.filter((item) => item.status === 'late').length
      const earlyLeaveDays = records.filter((item) => item.status === 'early_leave').length
      const leaveDays = 0 // 需要根据请假记录计算
      const averageWorkHours = records.length > 0 
        ? records.reduce((sum: number, item) => sum + (item.workHours || 0), 0) / records.length 
        : 0
      const totalOvertimeHours = records.reduce((sum: number, item) => sum + (item.overtimeHours || 0), 0)
      
      setAttendanceStats({
        totalDays,
        presentDays,
        absentDays,
        lateDays,
        earlyLeaveDays,
        leaveDays,
        averageWorkHours: Math.round(averageWorkHours * 10) / 10,
        totalOvertimeHours
      })
    } catch (error) {
      antMessage.error('获取考勤统计失败')
    }
  }

  // 初始化数据
  useEffect(() => {
    fetchAttendanceRecords()
    fetchLeaveRequests()
    fetchAttendanceStats()
  }, [])

  const handleAddAttendance = () => {
    if (!hasPermission('attendance:create')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingAttendance(null)
    setIsAttendanceFormVisible(true)
  }

  const handleEditAttendance = (record: AttendanceRecord) => {
    if (!hasPermission('attendance:edit')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingAttendance(record)
    setIsAttendanceFormVisible(true)
  }

  const handleDeleteAttendance = async (record: AttendanceRecord) => {
    if (!hasPermission('attendance:delete')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    
    try {
      await del(`/attendance/${record.id}`)
      antMessage.success('删除成功')
      fetchAttendanceRecords()
    } catch (error) {
      antMessage.error('删除失败')
    }
  }

  const handleAddLeaveRequest = () => {
    if (!hasPermission('attendance:create')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingLeaveRequest(null)
    setIsLeaveFormVisible(true)
  }

  const handleEditLeaveRequest = (request: LeaveRequest) => {
    if (!hasPermission('attendance:edit')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    setEditingLeaveRequest(request)
    setIsLeaveFormVisible(true)
  }

  const handleDeleteLeaveRequest = async (request: LeaveRequest) => {
    if (!hasPermission('attendance:delete')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    
    // 乐观更新
    const previous = leaveRequests
    setLeaveRequests(prev => prev.filter(r => r.id !== request.id))

    try {
      await del(`/leave-requests/${request.id}`)
      antMessage.success('删除成功')
      // 兜底同步
      fetchLeaveRequests()
    } catch (error) {
      // 回滚
      setLeaveRequests(previous)
      antMessage.error('删除失败')
    }
  }

  const handleApproveLeaveRequest = async (request: LeaveRequest, approved: boolean) => {
    if (!hasPermission('attendance:edit')) {
      antMessage.error('您没有权限执行此操作')
      return
    }
    
    // 乐观更新本地状态（与部门管理一致：先改本地，再立刻同步服务端）
    const prev = leaveRequests
    const nextStatus = approved ? 'approved' : 'rejected'
    setLeaveRequests(prev.map(r => r.id === request.id ? { ...r, status: nextStatus, approverName: '管理员', approvedAt: new Date().toISOString() } : r))
    
    try {
      await put(`/leave-requests/${request.id}`, {
        ...request,
            status: nextStatus,
            approverId: '1', // 当前用户ID
            approverName: '管理员',
            approvedAt: new Date().toISOString()
      })
      antMessage.success(approved ? '审批通过' : '审批拒绝')
      // 与部门管理相同：操作后立即拉取兜底
      fetchLeaveRequests()
    } catch (error) {
      // 回滚
      setLeaveRequests(prev)
      antMessage.error('审批失败')
          }
  }

  const handleAttendanceSubmit = async (values: AttendanceFormData) => {
    try {
    if (editingAttendance) {
        await put(`/attendance/${editingAttendance.id}`, values)
        antMessage.success('更新成功')
    } else {
        await post('/attendance', values)
        antMessage.success('添加成功')
    }
    setIsAttendanceFormVisible(false)
      fetchAttendanceRecords()
    } catch (error) {
      antMessage.error( editingAttendance ? '更新失败' : '添加失败')
  }
  }

  const handleLeaveSubmit = async (values: LeaveRequestFormData) => {
    try {
      if (editingLeaveRequest) {
        await put(`/leave-requests/${editingLeaveRequest.id}`, values)
        antMessage.success('更新成功')
    } else {
        await post('/leave-requests', values)
        antMessage.success('添加成功')
    }
    setIsLeaveFormVisible(false)
      fetchLeaveRequests()
    } catch (error) {
      antMessage.error( editingLeaveRequest ? '更新失败' : '添加失败')
    }
  }

  return (
    <div style={{ padding: '24px' }}>
      <PageHeader
        title="考勤管理"
        extra={
          <>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleAddAttendance}
              disabled={!hasPermission('attendance:create')}
            >
              添加考勤记录
            </Button>
            <Button 
              icon={<PlusOutlined />}
              onClick={handleAddLeaveRequest}
              disabled={!hasPermission('attendance:create')}
            >
              请假申请
            </Button>
          </>
        }
      />

      <Card>
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          items={[
            {
              key: 'records',
              label: '考勤记录',
              children: (
                <AttendanceList
                  records={attendanceRecords}
                  loading={loading}
                  onEdit={handleEditAttendance}
                  onDelete={handleDeleteAttendance}
                />
              ),
            },
            {
              key: 'leave',
              label: '请假申请',
              children: (
                <LeaveRequestList
                  requests={leaveRequests}
                  onEdit={handleEditLeaveRequest}
                  onDelete={handleDeleteLeaveRequest}
                  onApprove={handleApproveLeaveRequest}
                />
              ),
            },
            {
              key: 'stats',
              label: '考勤统计',
              children: (
                <AttendanceStats stats={attendanceStats} />
              ),
            },
          ]}
        />
      </Card>

      <AttendanceForm
        visible={isAttendanceFormVisible}
        record={editingAttendance}
        onSubmit={handleAttendanceSubmit}
        onCancel={() => setIsAttendanceFormVisible(false)}
      />

      <LeaveRequestForm
        visible={isLeaveFormVisible}
        request={editingLeaveRequest}
        onSubmit={handleLeaveSubmit}
        onCancel={() => setIsLeaveFormVisible(false)}
      />
    </div>
  )
}

export default AttendanceManagement 