export interface PerformanceIndicator {
  id: string
  name: string
  description: string
  weight: number
  category: 'work_quality' | 'work_efficiency' | 'teamwork' | 'innovation' | 'attendance'
  unit: string
  minScore: number
  maxScore: number
  isRequired: boolean
  createdAt: string
  updatedAt: string
}


export interface PerformanceRecord {
  id: string
  employeeId: string
  employeeName: string
  departmentId: string
  departmentName: string
  templateId: string
  templateName: string
  period: string // 考核周期，如 "2024-Q1"
  startDate: string
  endDate: string
  status: 'draft' | 'submitted' | 'reviewing' | 'completed' | 'cancelled'
  selfScore: number
  managerScore: number
  finalScore: number
  level: 'A' | 'B' | 'C' | 'D' | 'E' // 绩效等级
  selfEvaluation: string
  managerEvaluation: string
  indicators: PerformanceIndicatorScore[]
  submittedAt?: string
  reviewedAt?: string
  reviewerId?: string
  reviewerName?: string
  createdAt: string
  updatedAt: string
}

export interface PerformanceIndicatorScore {
  indicatorId: string
  indicatorName: string
  weight: number
  selfScore: number
  managerScore: number
  finalScore: number
  selfComment: string
  managerComment: string
}

export interface PerformanceInterview {
  id: string
  recordId: string
  employeeId: string
  employeeName: string
  interviewerId: string
  interviewerName: string
  interviewDate: string
  interviewType: 'regular' | 'improvement' | 'promotion'
  content: string
  improvementPlan: string
  nextGoals: string
  status: 'scheduled' | 'completed' | 'cancelled'
  createdAt: string
  updatedAt: string
}

export interface PerformanceStats {
  totalRecords: number
  completedRecords: number
  pendingRecords: number
  averageScore: number
  scoreDistribution: {
    A: number
    B: number
    C: number
    D: number
    E: number
  }
  topPerformers: Array<{
    employeeName: string
    score: number
    level: string
  }>
  departmentStats: Array<{
    departmentName: string
    averageScore: number
    recordCount: number
  }>
} 