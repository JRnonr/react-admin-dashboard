/* eslint-disable @typescript-eslint/no-explicit-any */
// 动态导入以避免首包体积膨胀
// import * as ExcelJS from 'exceljs'
// import { saveAs } from 'file-saver'

// 导出类型定义
export interface ExportConfig {
  filename: string
  sheetName?: string
  data: any[]
  columns: Array<{
    key: string
    title: string
    width?: number
    formatter?: (value: any) => string
  }>
}

export interface ImportConfig {
  requiredFields: string[]
  fieldMapping: Record<string, string>
  validator?: (data: any) => { valid: boolean; errors: string[] }
  transformer?: (data: any) => any
}

// 导出 Excel 文件
export const exportToExcel = async (config: ExportConfig) => {
  try {
    const ExcelJS: any = await import('exceljs')
    const { saveAs }: any = await import('file-saver')

    // 创建工作簿
    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet(config.sheetName || 'Sheet1')

    // 添加表头
    const headers = config.columns.map(col => col.title)
    worksheet.addRow(headers)

    // 设置表头样式
    const headerRow = worksheet.getRow(1)
    headerRow.font = { bold: true }
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' }
    }

    // 添加数据
    config.data.forEach(item => {
      const rowData = config.columns.map(column => {
        const value = (item as Record<string, any>)[column.key]
        return column.formatter ? column.formatter(value) : value
      })
      worksheet.addRow(rowData)
    })

    // 设置列宽
    config.columns.forEach((column, index) => {
      worksheet.getColumn(index + 1).width = column.width || 15
    })

    // 生成文件并下载
    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    })
    saveAs(blob, `${config.filename}.xlsx`)

    return { success: true, message: '导出成功' }
  } catch (error) {
    console.error('导出失败:', error)
    return { success: false, message: '导出失败' }
  }
}

// 导入 Excel 文件
export const importFromExcel = async (
  file: File, 
  config: ImportConfig
): Promise<{ success: boolean; data?: any[]; errors?: string[]; message: string }> => {
  try {
    const ExcelJS: any = await import('exceljs')

    const workbook = new ExcelJS.Workbook()
    const buffer = await file.arrayBuffer()
    await workbook.xlsx.load(buffer)

    const worksheet = workbook.getWorksheet(1)
    if (!worksheet) {
      return { success: false, message: '工作表不存在' }
    }

    const rows = worksheet.getRows(1, worksheet.rowCount)
    if (!rows || rows.length < 2) {
      return { success: false, message: '文件内容为空或格式不正确' }
    }

    // 获取表头
    const firstRow = rows[0]
    if (!firstRow || !firstRow.values) {
      return { success: false, message: '文件格式不正确' }
    }
    const headers = Array.isArray(firstRow.values) ? firstRow.values.slice(1) as string[] : []
    const dataRows = rows.slice(1)

    // 验证必填字段
    const missingFields = config.requiredFields.filter(field => 
      !headers.some(header => 
        header.toLowerCase().includes(field.toLowerCase()) ||
        config.fieldMapping[field]?.toLowerCase().includes(header.toLowerCase())
      )
    )

    if (missingFields.length > 0) {
      return { 
        success: false, 
        message: `缺少必填字段: ${missingFields.join(', ')}` 
      }
    }

    // 转换数据
    const transformedData = dataRows.map((row: any) => {
      const item: Record<string, any> = {}
      if (!row || !row.values) return item
      const values = Array.isArray(row.values) ? row.values.slice(1) as any[] : []
      
      headers.forEach((header: string, colIndex: number) => {
        const value = values[colIndex]
        
        // 查找对应的字段映射
        const mappedField = Object.keys(config.fieldMapping).find(key => 
          config.fieldMapping[key].toLowerCase() === header.toLowerCase() ||
          key.toLowerCase() === header.toLowerCase()
        )
        
        if (mappedField) {
          item[mappedField] = value
        } else {
          item[header] = value
        }
      })

      // 应用数据转换器
      if (config.transformer) {
        return config.transformer(item)
      }
      
      return item
    })

    // 验证数据
    const errors: string[] = []
    if (config.validator) {
      transformedData.forEach((item: any, index: number) => {
        const validation = config.validator!(item)
        if (!validation.valid) {
          validation.errors.forEach(error => {
            errors.push(`第${index + 2}行: ${error}`)
          })
        }
      })
    }

    if (errors.length > 0) {
      return { success: false, errors, message: '数据验证失败' }
    }

    return { success: true, data: transformedData, message: '导入成功' }
  } catch (error) {
    console.error('导入失败:', error)
    return { success: false, message: '导入失败' }
  }
}

// 生成导入模板
export const generateImportTemplate = async (config: ExportConfig) => {
  try {
    const ExcelJS: any = await import('exceljs')
    const { saveAs }: any = await import('file-saver')

    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Template')

    // 添加表头
    const headers = config.columns.map(col => col.title)
    worksheet.addRow(headers)

    // 设置表头样式
    const headerRow = worksheet.getRow(1)
    headerRow.font = { bold: true }
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' }
    }

    // 设置列宽
    config.columns.forEach((column, index) => {
      worksheet.getColumn(index + 1).width = column.width || 15
    })

    // 生成文件并下载
    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    })
    saveAs(blob, `${config.filename}_template.xlsx`)
  } catch (error) {
    console.error('生成模板失败:', error)
  }
}

// 格式化日期
export const formatDate = (date: any) => {
  if (!date) return ''
  if (typeof date === 'string') return date
  if (date instanceof Date) {
    return date.toISOString().split('T')[0]
  }
  return String(date)
}

// 格式化状态
export const formatStatus = (status: any) => {
  const statusMap: Record<string, string> = {
    active: '在职',
    inactive: '离职',
    pending: '待审批',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return statusMap[status] || status
} 