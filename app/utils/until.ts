/**
 * @description 获取图片资源
 * @param { string } path - 图片路径
 */
import { dayjs } from 'element-plus';

export function getImageUrl(path) {
  const modules = import.meta.glob('/src/assets/**/*', {
    query: '?url',
    eager: true
  });
  if (!modules[path])
    return;

  return modules[path].default;
}

/**
 * @description 字符串匹配
 * @param { string } str - 原始字符串
 * @param { string } value - 匹配值
 */
export function stringMatch(str, value) {
  if (!str)
    return str;

  const htmlStr = str.replaceAll?.(value, `<span style="color: #E80000">${value}</span>`);

  return htmlStr;
}

export default class Util {
  /**
   * 本地存储sessionStorage  localStroage的方法
   * @param key
   */
  static getSessionJson(key) {
    const bi = sessionStorage.getItem(key);
    return bi ? JSON.parse(bi) : null;
  }

  static async setSessionJson(key, data) {
    await sessionStorage.setItem(key, JSON.stringify(data));
  }

  static delSessionJson(key) {
    sessionStorage.removeItem(key);
  }

  static getLocalJson(key) {
    const bi = localStorage.getItem(key);
    return bi ? JSON.parse(bi) : null;
  }

  static async setLocalJson(key, data) {
    await localStorage.setItem(key, JSON.stringify(data));
  }

  static delLocalJson(key) {
    localStorage.removeItem(key);
  }

  static formatDate(cellValue, type = 1) {
    const date = cellValue ? new Date(cellValue) : new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
    const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
    const hours = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
    const minutes = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();
    const seconds = date.getSeconds() < 10 ? `0${date.getSeconds()}` : date.getSeconds();
    if (type === 1) {
      return `${month}-${day} ${hours}:${minutes}`;
    }
    else if (type === 2) {
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
  }
}

export function updateCountdown(current) {
  // 1. 深拷贝原始数据（保持不可变性）
  const next = current.map(item => ({ ...item }));

  // 2. 从秒开始逐级减1（固定顺序：天[0]、时[1]、分[2]、秒[3]）
  let carry = 1; // 需要借位的量

  for (let i = 3; i >= 0; i--) {
    const value = Number.parseInt(next[i].value, 10) - carry;

    if (value >= 0) {
      next[i].value = value.toString().padStart(2, '0');
      carry = 0;
    }
    else {
      // 处理借位
      const max = i === 3 ? 59 : i === 2 ? 59 : i === 1 ? 23 : Infinity;
      next[i].value = max.toString().padStart(2, '0');
      carry = 1;
    }
  }

  // 3. 检查是否全部归零
  return next.some(item => item.value !== '00') ? next : null;
}
export function getCountdownArray(targetTime, i18nUnits) {
  const target = dayjs(targetTime);
  const now = dayjs();

  if (!target.isValid())
    return [];

  const totalSeconds = target.diff(now, 'seconds');

  if (totalSeconds < 0) {
    return [
      { value: '00', unit: i18nUnits.day },
      { value: '00', unit: i18nUnits.hour },
      { value: '00', unit: i18nUnits.minute },
      { value: '00', unit: i18nUnits.second }
    ];
  }

  const { day, hour, minute, second } = i18nUnits || {
    day: 'day',
    hour: 'hour',
    minute: 'minute',
    second: 'second'
  };

  const padZero = num => (num < 10 ? `0${num}` : num.toString());

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return [
    { value: padZero(days), unit: day },
    { value: padZero(hours), unit: hour },
    { value: padZero(minutes), unit: minute },
    { value: padZero(seconds), unit: second }
  ];
}
export function markUpcomingEvents(events) {
  const now = Date.now();
  let minFutureTime = Infinity;
  let upcomingId = null;

  // 单次遍历找出最近的未来事件ID
  events.forEach((event) => {
    const time = new Date(event.dateTs).getTime();
    if (!isNaN(time) && time > now && time < minFutureTime) {
      minFutureTime = time;
      upcomingId = event.id;
    }
  });

  // 构建新数组并添加标记
  return events.map(event => ({
    ...event,
    upcoming: event.id === upcomingId ? 1 : 0
  }));
}

// 统计
export function load51LA(timeout = 3000) {
  return new Promise((resolve, reject) => {
    if (window.LA) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://sdk.51.la/js-sdk-pro.min.js';
    script.async = true;

    const timer = setTimeout(() => {
      console.warn('51.la 加载超时，已跳过');
      cleanup();
      reject(new Error('51.la timeout'));
    }, timeout);

    function cleanup() {
      clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
    }

    script.onload = () => {
      cleanup();
      resolve();
    };

    script.onerror = () => {
      cleanup();
      reject(new Error('51.la load error'));
    };

    document.head.appendChild(script);
  });
}
