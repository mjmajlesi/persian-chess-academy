import type { Lesson, PillarId } from '../types/chess-content';

export const PILLAR_RELEASE_ORDER = ['openings', 'tactics', 'strategy', 'endgames'] as const satisfies readonly PillarId[];

export interface CurriculumTopic {
  id: string;
  title: string;
}

// The topic inventory is independent of the evidence attached to each lesson.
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
  ],
  'tactics-fork': [
    { id: 'fork-classic', title: 'چنگال کلاسیک اسب به شاه و رخ' },
    { id: 'fork-pawn-and-other', title: 'چنگال پیاده با پشتیبانی و دفاع حریف' },
    { id: 'fork-safety-check', title: 'بررسی امنیت خانه فرود چنگال' }
  ],
  'tactics-skewer-and-trapped': [
    { id: 'skewer-pattern', title: 'سیخ‌کوب خطی' },
    { id: 'double-attack', title: 'حمله دوگانه با وزیر' },
    { id: 'trapped-piece', title: 'به دام انداختن مهره' }
  ],
  'tactics-back-rank-mate': [
    { id: 'back-rank-mate', title: 'مات ردیف آخر' },
    { id: 'back-rank-luft', title: 'ایجاد راه تنفس شاه' },
    { id: 'back-rank-double-rook', title: 'غلبه با جفت رخ و پیشگیری از غفلت' }
  ],
  'tactics-pin': [
    { id: 'pin-absolute', title: 'میخ‌کوب مطلق' },
    { id: 'pin-relative-and-pressure', title: 'میخ‌کوب نسبی و مهاجم اضافه' },
    { id: 'pin-support-check', title: 'پشتیبانی مهره میخ‌کوب‌کننده' }
  ],
  'tactics-tactical-motifs': [
    { id: 'removing-defender', title: 'حذف مدافع' },
    { id: 'deflection', title: 'انحراف' },
    { id: 'decoy', title: 'جذب' },
    { id: 'clearance', title: 'پاک‌سازی' }
  ],
  'tactics-named-mates': [
    { id: 'smothered-mate', title: 'مات خفه' },
    { id: 'arabian-mate', title: 'مات عربی' },
    { id: 'anastasia-mate', title: 'مات آناستازیا' }
  ],
  'tactics-discovered-attack': [
    { id: 'double-check', title: 'کیش دوگانه' },
    { id: 'discovered-attack', title: 'حمله کشف‌دار' },
    { id: 'windmill', title: 'آسیاب بادی' }
  ],
  'tactics-zwischenzug-overload-interference': [
    { id: 'zwischenzug', title: 'حرکت میانی' },
    { id: 'overload', title: 'بار اضافی' },
    { id: 'interference', title: 'تداخل' }
  ],
  'tactics-calculation-and-draws': [
    { id: 'candidate-moves', title: 'مقایسه حرکت‌های نامزد' },
    { id: 'perpetual-check', title: 'کیش دائمی' },
    { id: 'stalemate-trick', title: 'ترفند پات' }
  ],
  'strategy-king-safety': [
    { id: 'castling-safety-and-rook', title: 'امنیت شاه و فعال‌سازی رخ با قلعه' },
    { id: 'king-shield-and-exception', title: 'سپر پیاده‌ای و استثنای قاعده قلعه' }
  ],
  'strategy-center-and-pawn-chains': [
    { id: 'pawn-chain-base', title: 'حمله به پایه زنجیره پیاده‌ای' },
    { id: 'pawn-break-timing', title: 'زمان‌بندی شکست پیاده‌ای با توجه به فعالیت' }
  ],
  'strategy-good-bad-bishop': [
    { id: 'good-vs-bad-bishop', title: 'فیل خوب و بد و خانه‌های هم‌رنگ' },
    { id: 'color-complex-trade', title: 'تعویض و فعال‌سازی فیل در آخر بازی' }
  ],
  'strategy-open-file': [
    { id: 'open-vs-semi-open-file', title: 'تشخیص ستون باز و نیمه‌باز' },
    { id: 'rook-coordination-7th-rank', title: 'هماهنگی رخ‌ها و نفوذ به ردیف هفتم' }
  ],
  'strategy-knight-vs-bishop-trades': [
    { id: 'knight-vs-bishop-structure', title: 'اسب در برابر فیل در ساختار بسته و باز' },
    { id: 'trades-and-endgame-transition', title: 'تعویض مهره‌ها و گذار به آخر بازی' }
  ],
  'strategy-iqp-and-hanging-pawns': [
    { id: 'iqp-blockade-and-activity', title: 'پیاده منفرد: محاصره و فعالیت مهره‌ها' },
    { id: 'hanging-pawns-timing', title: 'زمان‌بندی پیشروی پیاده‌های آویزان' }
  ],
  'strategy-outpost': [
    { id: 'outpost-identification', title: 'تشخیص پایگاه دائمی' },
    { id: 'outpost-challenge-and-trade', title: 'مقابله با چالش و تعویض روی پایگاه' }
  ],
  'strategy-minority-attack-counterplay': [
    { id: 'minority-attack-plan', title: 'طرح حمله اقلیت و شکست b4–b5' },
    { id: 'defender-counterplay', title: 'دفاع فعال و ضدبازی در برابر حمله اقلیت' }
  ],
  'strategy-space-prophylaxis-attack': [
    { id: 'space-and-prophylaxis', title: 'فضای بیشتر و پیشگیری' },
    { id: 'exchange-sacrifice-and-attack', title: 'قربانی کیفیت با جبران عینی و حمله به شاه' }
  ],
  'endgames-two-rooks-mate': [
    { id: 'ladder-mate', title: 'مات نردبانی و بستن راه فرار' },
    { id: 'rook-under-attack', title: 'جابه‌جایی رخ هنگامی که شاه به آن حمله می‌کند' }
  ],
  'endgames-queen-mate': [
    { id: 'queen-box', title: 'کوچک‌کردن حصار وزیر' },
    { id: 'queen-king-support', title: 'نزدیک کردن شاه برای حمایت' },
    { id: 'queen-mate-vs-stalemate', title: 'فرق مات و پات' }
  ],
  'endgames-rook-mate': [
    { id: 'king-rook-cooperation', title: 'همکاری شاه و رخ برای آماده‌سازی مات' },
    { id: 'rook-vs-passed-pawn', title: 'مهار پیادهٔ رونده قبل از اجرای مات' }
  ],
  'endgames-opposition': [
    { id: 'direct-opposition', title: 'تقابل مستقیم' },
    { id: 'distant-opposition', title: 'تبدیل تقابل دور به مستقیم' },
    { id: 'king-penetration', title: 'نفوذ پس از کنار رفتن شاه' }
  ],
  'endgames-pawn-square': [
    { id: 'square-boundary', title: 'مرز قانون مربع و نوبت حرکت' },
    { id: 'initial-double-step', title: 'اثر پیشروی دوخانه‌ای' },
    { id: 'queen-vs-pawn', title: 'وزیر در برابر پیادهٔ نزدیک ترفیع و دفاع پات' }
  ],
  'endgames-key-squares': [
    { id: 'key-square-boundary', title: 'مرز خانهٔ کلیدی و خانهٔ مجاور آن' },
    { id: 'triangulation', title: 'مثلث‌سازی' },
    { id: 'zugzwang-and-reserve', title: 'زوگزوانگ با حرکت ذخیره' }
  ],
  'endgames-lucena': [
    { id: 'lucena-bridge', title: 'شاه بریده‌شده و ساختن پل' },
    { id: 'lucena-alternative-defense', title: 'نوبت مدافع و کیش جایگزین' },
    { id: 'lucena-premature-block', title: 'تشخیص زمان نامناسب برای پوشاندن کیش' }
  ],
  'endgames-rook-draws': [
    { id: 'philidor-third-rank', title: 'فیلیپدور: دفاع ردیف سوم و کیش از پشت' },
    { id: 'vancura-side-checks', title: 'وانچورا: کیش از پهلو مقابل پیادهٔ کناری' },
    { id: 'rook-behind-passer', title: 'رخ پشت پیادهٔ رونده و استثنای سد از جلو' }
  ],
  'endgames-minor-piece-fortress': [
    { id: 'same-color-bishops', title: 'فیل‌های هم‌رنگ' },
    { id: 'opposite-color-bishops', title: 'فیل‌های ناهم‌رنگ' },
    { id: 'knight-versus-bishop', title: 'اسب در برابر فیل' },
    { id: 'wrong-bishop-fortress', title: 'قلعهٔ دفاعی شاه با فیل نادرست و پیادهٔ کناری' }
  ]
};

export function getActivityIds(lesson: Lesson): string[] {
  return [
    ...lesson.examples.map(({ id }) => id),
    ...(lesson.openingBranches ?? []).map(({ id }) => id),
    ...lesson.exercises.map(({ id }) => id),
    ...lesson.commonMistakes.map(({ id }) => id),
    ...(lesson.activities ?? []).map(({ id }) => id)
  ];
}
