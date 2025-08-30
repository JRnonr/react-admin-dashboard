export interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  date: string
  checkInTime?: string
  checkOutTime?: string
  status: 'normal' | 'late' | 'early_leave' | 'absent' | 'leave'
  workHours?: number
  overtimeHours?: number
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  leaveType: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity'
  startDate: string
  endDate: string
  days: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  approverId?: string
  approverName?: string
  approvedAt?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface AttendanceStats {
  totalDays: number
  presentDays: number
  absentDays: number
  lateDays: number
  earlyLeaveDays: number
  leaveDays: number
  averageWorkHours: number
  totalOvertimeHours: number
}

export interface AttendanceFormData {
  date: string
  checkInTime?: string
  checkOutTime?: string
  status: 'normal' | 'late' | 'early_leave' | 'absent' | 'leave'
  notes?: string
}

export interface LeaveRequestFormData {
  leaveType: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity'
  startDate: string
  endDate: string
  reason: string
} 