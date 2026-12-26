import type { Lesson, PillarId } from '../types/chess-content';

export const PILLAR_RELEASE_ORDER = ['openings', 'tactics', 'strategy', 'endgames'] as const;
export const UPGRADED_PILLARS: readonly PillarId[] = ['openings'];

export interface CurriculumTopic {
  id: string;
  title: string;
}

// Each approved pillar adds its fixed topic inventory, independently of lesson activity tags.
export const REQUIRED_TOPICS: Readonly<Record<string, readonly CurriculumTopic[]>> = {
  'openings-center-and-development': [
    { id: 'center-control', title: 'کنترل مرکز در حرکت‌های آغازین' },
    { id: 'development-and-castling', title: 'توسعه سریع و قلعه رفتن' },
    { id: 'asymmetrical-response', title: 'پاسخ به چالش نامتقارن مرکز' }
  ],
  'openings-early-queen-traps': [
    { id: 'f7-defense', title: 'خنثی کردن تهدید زودهنگام روی f7' },
    { id: 'queen-retreat-branch', title: 'پاسخ به عقب‌نشینی وزیر به f3' },
    { id: 'fork-punishment', title: 'تنبیه اشتباه دفاعی و چنگال e5/h8' }
  ],
  'openings-london-repertoire': [
    { id: 'london-setup', title: 'آرایش مثلثی لندن و عقب‌نشینی Bg3' },
    { id: 'london-transposition', title: 'جابه‌جایی ترتیب حرکت‌ها از مسیر Nf6' },
    { id: 'london-qb6-defense', title: 'دفاع از b2 در برابر حمله Qb6' }
  ],
  'openings-italian-game': [
    { id: 'italian-center-break', title: 'آماده‌سازی مرکز با c3 و d4' },
    { id: 'italian-quiet-line', title: 'شاخه آرام ایتالیایی با d3' },
    { id: 'italian-hungarian-branch', title: 'مقابله با دفاع مجارستانی Be7' }
  ],
  'openings-black-e4-and-scotch': [
    { id: 'scotch-center-opening', title: 'باز شدن مرکز در گشایش اسکاتلندی' },
    { id: 'black-vs-italian', title: 'پاسخ ساده سیاه مقابل ایتالیایی' },
    { id: 'scotch-gambit-counter', title: 'ضدحمله d5 در گامبی اسکاتلندی' }
  ],
  'openings-black-d4-and-qgd': [
    { id: 'qgd-solid-center', title: 'گامبی وزیر ردشده و حفظ تنش مرکزی' },
    { id: 'qgd-transposition', title: 'رسیدن به QGD از ترتیب 1. Nf3' },
    { id: 'qgd-vs-london', title: 'مقابله فعال سیاه با آرایش لندن' }
  ],
  'openings-sicilian-structure': [
    { id: 'sicilian-open-file', title: 'ایجاد ستون نیمه‌باز c در سیسیلی باز' },
    { id: 'sicilian-closed-difference', title: 'تفاوت سیسیلی بسته با سیسیلی باز' },
    { id: 'sicilian-alapin-response', title: 'پاسخ فعال به سیسیلی آلاپین' }
  ],
  'openings-french-vs-carokann': [
    { id: 'french-advance-break', title: 'فشار به پایه زنجیره d4 با c5 در فرانسوی' },
    { id: 'carokann-light-bishop', title: 'خروج فیل روشن c8 پیش از e6 در کاروکان' },
    { id: 'french-exchange-symmetry', title: 'شاخه تعویضی و باز شدن مرکز' }
  ],
  'openings-kings-indian-ideas': [
    { id: 'kid-closed-center', title: 'بسته شدن مرکز و مسابقه دو جناح' },
    { id: 'kid-exchange-shift', title: 'تغییر طرح پس از تعویض dxe5 و وزیرها' },
    { id: 'kid-samisch-response', title: 'مقابله با ساختار سامیش f3 و Be3' }
  ]
};

export function getActivityIds(lesson: Lesson): string[] {
  const mistakes = lesson.commonMistakes.flatMap((mistake) => typeof mistake === 'string' ? [] : [mistake.id]);
  return [
    ...lesson.examples.map(({ id }) => id),
    ...(lesson.openingBranches ?? []).map(({ id }) => id),
    ...lesson.exercises.map(({ id }) => id),
    ...mistakes,
    ...(lesson.activities ?? []).map(({ id }) => id)
  ];
}