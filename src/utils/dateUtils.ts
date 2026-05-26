import { toLunar } from 'lunar';
import { getChineseHolidays, solarTerms } from '../data/holidays';
import { DateInfo } from '../types';

/**
 * 将日期转换为本地 YYYY-MM-DD 格式（修复时区问题）
 */
function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 获取农历信息
 */
export function getLunarInfo(date: Date): string {
  try {
    const lunarResult = toLunar(date);
    const lunar = lunarResult.lunar;
    
    const monthZh = ['', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
    const dayZh = [
      '', '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
      '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
      '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
    ];
    
    const month = monthZh[lunar.month];
    const day = dayZh[lunar.day];
    const leap = lunar.isLeapMonth ? '闰' : '';
    return `${leap}${month}月${day}`;
  } catch {
    return '农历';
  }
}

/**
 * 获取指定日期的详细信息
 */
export function getDateInfo(date: Date): DateInfo {
  const dateString = toLocalDateString(date); // YYYY-MM-DD 使用本地时间
  const dayOfWeek = date.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  const lunar = getLunarInfo(date);
  
  const holidayMap = getChineseHolidays(date.getFullYear());
  const holiday = holidayMap[dateString];
  const term = solarTerms[dateString];

  return {
    lunar: lunar,
    solarTerm: term,
    holiday: holiday,
    isHoliday: !!holiday || isWeekend,
    isWeekend: isWeekend,
  };
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
export function formatDateToString(date: Date): string {
  return toLocalDateString(date);
}

/**
 * 获取两个日期之间的所有日期
 */
export function getDatesBetween(startDate: Date, endDate: Date): Date[] {
  const dates: Date[] = [];
  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    dates.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dates;
}

/**
 * 获取月份的所有周
 */
export function getMonthWeeks(year: number, month: number): Date[][] {
  const weeks: Date[][] = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  
  let currentWeek: Date[] = [];
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const currentDate = new Date(startDate);
  
  while (currentDate <= lastDay) {
    currentWeek.push(new Date(currentDate));
    
    if (currentDate.getDay() === 6 || currentDate > lastDay) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    
    currentDate.setDate(currentDate.getDate() + 1);
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return weeks;
}
