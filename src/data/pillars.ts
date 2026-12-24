import type { Pillar, PillarId } from '../types/chess-content';

export const PILLARS: Pillar[] = [
  {
    id: 'openings',
    titleFa: 'گشایش‌ها',
    titleEn: 'Openings',
    description: 'شروع درست بازی، کنترل مرکز و وارد کردن سریع مهره‌ها به میدان.',
    icon: '♙',
    order: 1
  },
  {
    id: 'tactics',
    titleFa: 'تاکتیک‌ها و تکنیک‌ها',
    titleEn: 'Tactics & Techniques',
    description: 'دیدن ضربه‌های ناگهانی مثل چنگال، میخ‌کوب و حمله کشف‌دار.',
    icon: '♞',
    order: 2
  },
  {
    id: 'strategy',
    titleFa: 'استراتژی‌ها',
    titleEn: 'Strategy',
    description: 'برنامه‌ریزی میان‌بازی، امنیت شاه و کنترل خانه‌ها و ستون‌های کلیدی.',
    icon: '♝',
    order: 3
  },
  {
    id: 'endgames',
    titleFa: 'آخر بازی‌ها',
    titleEn: 'Endgames',
    description: 'تبدیل برتری به برد با فنون ساده و دقیق مثل مات دو رخ و تقابل شاه‌ها.',
    icon: '♜',
    order: 4
  }
];

export function getPillarById(id: PillarId): Pillar | undefined {
  return PILLARS.find((pillar) => pillar.id === id);
}
