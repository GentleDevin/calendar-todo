// 待办事项类型
export interface TodoItem {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

// 日期信息类型
export interface DateInfo {
  lunar: string; // 农历
  solarTerm?: string; // 节气
  holiday?: string; // 假期名称
  isHoliday: boolean;
  isWeekend: boolean;
}
