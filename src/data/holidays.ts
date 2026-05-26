import { toLunar } from 'lunar';

// 24节气数据（暂保留 2026 年的示例；可扩展为按年计算）
export const solarTerms: Record<string, string> = {
  '2026-01-20': '大寒',
  '2026-02-04': '立春',
  '2026-02-19': '雨水',
  '2026-03-05': '惊蛰',
  '2026-03-20': '春分',
  '2026-04-04': '清明',
  '2026-04-20': '谷雨',
  '2026-05-05': '立夏',
  '2026-05-21': '小满',
  '2026-06-05': '芒种',
  '2026-06-21': '夏至',
  '2026-07-07': '小暑',
  '2026-07-22': '大暑',
  '2026-08-07': '立秋',
  '2026-08-23': '处暑',
  '2026-09-07': '白露',
  '2026-09-22': '秋分',
  '2026-10-08': '寒露',
  '2026-10-23': '霜降',
  '2026-11-07': '立冬',
  '2026-11-22': '小雪',
  '2026-12-07': '大雪',
  '2026-12-21': '冬至',
};

function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function findSolarDateForLunar(year: number, lunarMonth: number, lunarDay: number, allowLeap = false): string | null {
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  const cur = new Date(start);

  while (cur <= end) {
    try {
      const res = toLunar(new Date(cur));
      const l = res.lunar;
      if (l.month === lunarMonth && l.day === lunarDay) {
        if (!l.isLeapMonth || allowLeap) {
          return toLocalDateString(cur);
        }
      }
    } catch (e) {
      // ignore conversion errors
    }
    cur.setDate(cur.getDate() + 1);
  }

  return null;
}

/**
 * 按年生成中国法定节假日映射（YYYY-MM-DD -> 节日名称）
 * 目前以常见法定节假日为主：元旦、春节、清明、劳动节、端午、中秋、国庆
 */
export function getChineseHolidays(year: number): Record<string, string> {
  const holidays: Record<string, string> = {};

  // 元旦
  holidays[`${year}-01-01`] = '元旦';

  // 春节：农历正月初一起 7 天
  const spring = findSolarDateForLunar(year, 1, 1);
  if (spring) {
    const start = new Date(spring);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      holidays[toLocalDateString(d)] = '春节';
    }
  }

  // 清明：优先使用已知节气表（如有），否则取 4 月 4 日为默认
  const qingmingKey = Object.keys(solarTerms).find(k => solarTerms[k] === '清明' && k.startsWith(`${year}-`));
  const qingmingStart = qingmingKey ? new Date(qingmingKey) : new Date(year, 3, 4);
  for (let i = 0; i < 3; i++) {
    const d = new Date(qingmingStart);
    d.setDate(qingmingStart.getDate() + i);
    holidays[toLocalDateString(d)] = '清明节';
  }

  // 劳动节：5 月 1-5 日
  for (let i = 1; i <= 5; i++) {
    const d = new Date(year, 4, i);
    holidays[toLocalDateString(d)] = '劳动节';
  }

  // 端午节：农历五月初五，假期一般 3 天（如需精确，请以国务院公布为准）
  const duanwu = findSolarDateForLunar(year, 5, 5);
  if (duanwu) {
    const start = new Date(duanwu);
    for (let i = 0; i < 3; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      holidays[toLocalDateString(d)] = '端午节';
    }
  }

  // 中秋节：农历八月十五，假期一般 3 天
  const zhongqiu = findSolarDateForLunar(year, 8, 15);
  if (zhongqiu) {
    const start = new Date(zhongqiu);
    for (let i = 0; i < 3; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      holidays[toLocalDateString(d)] = '中秋节';
    }
  }

  // 国庆节：10 月 1-7 日
  for (let i = 1; i <= 7; i++) {
    const d = new Date(year, 9, i);
    holidays[toLocalDateString(d)] = '国庆节';
  }

  return holidays;
}


