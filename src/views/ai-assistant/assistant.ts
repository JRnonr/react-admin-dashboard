import { post, get } from '../../api/request'

export interface AssistantBackendReply {
  type?: 'text' | 'list' | 'card' | 'actions'
  message?: string
  data?: unknown
}

interface Employee {
  id: string
  employeeId: string
  name: string
  departmentName?: string
  position?: string
}

const tryLocalEmployeeSearch = async (input: string): Promise<string | null> => {
  const text = input.trim()

  if (/^(员工查询|查询员工)$/u.test(text)) {
    return '请提供要查询的姓名，例如：查询 张三 的信息'
  }

  // 先匹配“查询 张三 ...”优先
  let m = text.match(/查询\s*([^，。\s]+?)(?:的?(?:信息|资料)?)?(?:$|\s|[，。])/u)
  // 再匹配“查找/搜索/找 张三 ...”
  if (!m) m = text.match(/(?:查找|搜索|找)\s*([^，。\s]+?)(?:的?(?:信息|资料)?)?(?:$|\s|[，。])/u)

  const name = m?.[1]?.trim()

  // 过滤误识别：如仅匹配到单个“询”
  if (!name || name === '询') return null

  const resp = await get<Employee[]>(`/employees`, { name_like: name })
  const list = resp.data || []
  if (list.length === 0) return `未找到相关员工（关键词：${name}）`
  const lines = list.slice(0, 5).map(e => `- ${e.name}（${e.departmentName || '未知部门'}｜${e.position || '未知职位'}｜工号${e.employeeId}）`)
  return `找到 ${list.length} 位员工，展示前 ${Math.min(5, list.length)} 条：\n${lines.join('\n')}`
}

// 统一对外：优先尝试本地“简易员工查询”，否则调用后端助手接口
export async function processUserMessage(input: string): Promise<string> {
  // 1) 简易本地员工查询（仅测试用途）
  try {
    const local = await tryLocalEmployeeSearch(input)
    if (local) return local
  } catch {
    // 忽略本地兜底错误，继续走后端
  }

  // 2) 后端助手接口
  try {
    const resp = await post<AssistantBackendReply>('/assistant/chat', {
      text: input,
    })
    const payload = resp.data

    if (!payload) return '后端未返回有效结果'

    if (payload.type === 'text' || payload.message) {
      return payload.message || ''
    }

    return '已收到后端响应，但前端尚未实现该类型的渲染。'
  } catch (e) {
    return '助手服务暂未配置或请求失败，请稍后重试。'
  }
} 