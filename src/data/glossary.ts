import type { GlossaryTerm } from '../types/chess-content';

export const GLOSSARY: GlossaryTerm[] = [
  {
    id: 'opening',
    termFa: 'گشایش',
    termEn: 'Opening',
    definition: 'بخش آغازین بازی که در آن برای مرکز می‌جنگی، مهره‌ها را وارد بازی می‌کنی و شاه را به جای امن می‌بری.',
    notationExample: '1. e4 e5 2. Nf3 Nc6',
    relatedLessonId: 'openings-center-and-development'
  },
  {
    id: 'development',
    termFa: 'توسعهٔ مهره‌ها',
    termEn: 'Development',
    definition: 'آوردن مهره‌ها از خانه‌های آغازین به خانه‌هایی که از آنجا در کنترل صفحه یا حمله و دفاع نقش داشته باشند.',
    notationExample: 'Nf3',
    relatedLessonId: 'openings-center-and-development'
  },
  {
    id: 'castling',
    termFa: 'قلعه رفتن',
    termEn: 'Castling',
    definition: 'حرکت ویژه‌ای که در آن شاه دو خانه به سمت رخ می‌رود و رخ به خانهٔ کناری شاه در سمت مرکز می‌آید. شرایط قانونی این حرکت را در درس امنیت شاه ببین.',
    notationExample: 'O-O',
    relatedLessonId: 'strategy-king-safety'
  },
  {
    id: 'fork',
    termFa: 'چنگال',
    termEn: 'Fork',
    definition: 'حملهٔ هم‌زمان یک مهره به دو یا چند هدف. مثلاً اسب به شاه کیش می‌دهد و هم‌زمان یک رخ را تهدید می‌کند.',
    notationExample: 'Nc7+',
    relatedLessonId: 'tactics-fork'
  },
  {
    id: 'pin',
    termFa: 'میخ‌کوب',
    termEn: 'Pin',
    definition: 'وقتی جابه‌جایی یک مهره، مهره‌ای ارزشمندتر پشت آن را در معرض حمله می‌گذارد. اگر مهرهٔ پشتی شاه باشد، حرکتِ بازکنندهٔ خط کیش غیرقانونی است.',
    notationExample: 'Re1',
    relatedLessonId: 'tactics-pin'
  },
  {
    id: 'discovered-attack',
    termFa: 'حملهٔ کشف‌دار',
    termEn: 'Discovered Attack',
    definition: 'حمله‌ای که با کنار رفتن یک مهره و باز شدن خطِ رخ، فیل یا وزیرِ پشت آن شکل می‌گیرد.',
    relatedLessonId: 'tactics-discovered-attack'
  },
  {
    id: 'double-check',
    termFa: 'کیش دوگانه',
    termEn: 'Double Check',
    definition: 'وقتی دو مهره هم‌زمان به شاه کیش می‌دهند. تنها راه دفع آن حرکت دادن شاه به خانه‌ای امن است.',
    notationExample: 'Nf6+',
    relatedLessonId: 'tactics-discovered-attack'
  },
  {
    id: 'open-file',
    termFa: 'ستون باز',
    termEn: 'Open File',
    definition: 'ستونی که هیچ پیاده‌ای از هیچ‌کدام از دو طرف ندارد. معمولاً رخ در چنین ستونی برد بیشتری دارد.',
    notationExample: 'Rd1',
    relatedLessonId: 'strategy-open-file'
  },
  {
    id: 'outpost',
    termFa: 'پایگاه',
    termEn: 'Outpost',
    definition: 'خانه‌ای که می‌توان مهره‌ای مثل اسب را روی آن مستقر کرد، چون پیاده‌های حریف نمی‌توانند آن را از آن خانه برانند.',
    notationExample: 'Nd5',
    relatedLessonId: 'strategy-outpost'
  },
  {
    id: 'checkmate',
    termFa: 'کیش‌ومات',
    termEn: 'Checkmate',
    definition: 'شاه در کیش است و با هیچ حرکت قانونی از کیش بیرون نمی‌آید. بازی با بردِ طرفِ کیش‌دهنده تمام می‌شود.',
    notationExample: 'Rb8#',
    relatedLessonId: 'endgames-two-rooks-mate'
  },
  {
    id: 'stalemate',
    termFa: 'پات',
    termEn: 'Stalemate',
    definition: 'نوبت یک بازیکن است و هیچ حرکت قانونی ندارد، اما شاهش در کیش نیست. نتیجهٔ بازی مساوی است.',
    relatedLessonId: 'endgames-two-rooks-mate'
  },
  {
    id: 'opposition',
    termFa: 'تقابل شاه‌ها',
    termEn: 'Opposition',
    definition: 'در تقابل مستقیم، دو شاه روی یک ردیف یا ستون روبه‌روی هم‌اند و یک خانهٔ خالی بینشان است. شاهی که نوبت حرکت دارد معمولاً باید کنار برود.',
    notationExample: 'Kd6',
    relatedLessonId: 'endgames-opposition'
  },
  {
    id: 'promotion',
    termFa: 'ترفیع پیاده',
    termEn: 'Promotion',
    definition: 'پیاده‌ای که به آخرین ردیف می‌رسد، در همان حرکت به انتخاب بازیکن به وزیر، رخ، فیل یا اسبِ هم‌رنگ تبدیل می‌شود.',
    notationExample: 'e8=Q',
    relatedLessonId: 'endgames-opposition'
  },
  {
    id: 'lucena',
    termFa: 'موقعیت لوچنا',
    termEn: 'Lucena Position',
    definition: 'الگوی بردِ آخر بازی رخ و پیاده در برابر رخ؛ رخِ طرف حمله با ساختن «پل» جلوی کیش‌ها را می‌گیرد تا پیاده بتواند ترفیع بگیرد.',
    notationExample: 'Rc4',
    relatedLessonId: 'endgames-lucena'
  }
];

export const NOTATION_GUIDE = [
  { notation: 'K, Q, R, B, N', description: 'به‌ترتیب: شاه، وزیر، رخ، فیل، اسب.' },
  { notation: 'a1, e4, h8', description: 'نام خانه: حرف ستون و سپس شمارهٔ ردیف.' },
  { notation: 'Nf3, e4', description: 'اسب به خانهٔ `f3` می‌رود؛ نام خالیِ خانه مثل `e4` حرکتِ پیاده را نشان می‌دهد.' },
  { notation: 'Bxe5', description: '`x` یعنی گرفتن: در این مثال فیل مهره‌ای را در `e5` می‌گیرد.' },
  { notation: 'O-O, O-O-O', description: 'قلعهٔ کوتاه و قلعهٔ بلند؛ با حرف `O` نوشته می‌شوند.' },
  { notation: '+, #', description: 'به‌ترتیب علامت کیش و کیش‌ومات در پایان حرکت.' },
  { notation: 'e8=Q', description: 'پیاده در `e8` به وزیر ترفیع می‌گیرد.' },
  { notation: '1. e4 e5 2. Nf3', description: 'پس از شمارهٔ حرکت، نوبت سفید و بعد نوبت سیاه نوشته می‌شود.' }
];
