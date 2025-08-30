export interface EmployeeStats {
  totalEmployees: number
  activeEmployees: number
  inactiveEmployees: number
  newEmployeesThisMonth: number
  resignedEmployeesThisMonth: number
  genderDistribution: {
    male: number
    female: number
  }
  ageDistribution: {
    '18-25': number
    '26-35': number
    '36-45': number
    '46-55': number
    '55+': number
  }
  departmentDistribution: Array<{
    departmentName: string
    employeeCount: number
    percentage: number
  }>
  positionDistribution: Array<{
    position: string
    employeeCount: number
    percentage: number
  }>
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
  monthlyAttendance: Array<{
    month: string
    presentDays: number
    absentDays: number
    lateDays: number
  }>
  departmentAttendance: Array<{
    departmentName: string
    averageAttendanceRate: number
    totalEmployees: number
  }>
}

export interface SalaryStats {
  totalSalary: number
  averageSalary: number
  minSalary: number
  maxSalary: number
  salaryDistribution: Array<{
    range: string
    employeeCount: number
    percentage: number
  }>
  departmentSalary: Array<{
    departmentName: string
    averageSalary: number
    totalSalary: number
    employeeCount: number
  }>
  positionSalary: Array<{
    position: string
    averageSalary: number
    employeeCount: number
  }>
}

export interface ChartData {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string | string[]
    borderWidth?: number
  }>
} 