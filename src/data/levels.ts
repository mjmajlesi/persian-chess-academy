import type { LevelId, LevelInfo } from '../types/chess-content';

export const LEVELS: LevelInfo[] = [
  {
    id: 'beginner',
    labelFa: 'مبتدی',
    eloRange: '400–800',
    description: 'مفاهیم پایه و قوانین طلایی برای شروع مطمئن.',
    order: 1
  },
  {
    id: 'intermediate',
    labelFa: 'متوسط',
    eloRange: '800–1400',
    description: 'تکنیک‌ها و برنامه‌های کاربردی برای بردن بازی‌های روزمره.',
    order: 2
  },
  {
    id: 'advanced',
    labelFa: 'پیشرفته‌تر',
    eloRange: '1400+',
    description: 'مفاهیم عمیق‌تر موقعیتی و آخر بازی‌های دقیق.',
    order: 3
  }
];

export function getLevelById(id: LevelId): LevelInfo | undefined {
  return LEVELS.find((level) => level.id === id);
}
