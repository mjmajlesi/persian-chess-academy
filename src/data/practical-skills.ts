import { getActivityIds } from './curriculum';
import type { Lesson, LevelId } from '../types/chess-content';

interface ActivityDestination {
  lessonId: string;
  activityId: string;
}

interface SkillEntry {
  task: string;
  successCue: string;
  destination: ActivityDestination;
}

interface PracticalSkill {
  id: string;
  title: string;
  levels: Record<LevelId, SkillEntry>;
}

export const PRACTICAL_SKILLS: readonly PracticalSkill[] = [
  {
    id: 'calculation', title: 'محاسبه و حرکت‌های نامزد',
    levels: {
      beginner: { task: 'گزینه‌های کیش، گرفتن و تهدید', successCue: 'برای یک حرکت، پاسخ حریف را پیدا می‌کنی.', destination: { lessonId: 'endgames-two-rooks-mate', activityId: 'endgames-ladder-act-calc' } },
      intermediate: { task: 'مقایسهٔ دو حرکت نامزد', successCue: 'هر گزینه را در برابر پاسخ جدی حریف می‌سنجی.', destination: { lessonId: 'tactics-pin', activityId: 'tactics-pin-act-calc' } },
      advanced: { task: 'دفاع‌های جایگزین و توقف ترکیب', successCue: 'دلیل انتخاب حرکت اول و رد گزینهٔ دیگر را توضیح می‌دهی.', destination: { lessonId: 'tactics-calculation-and-draws', activityId: 'tactics-calc-act-calc' } }
    }
  },
  {
    id: 'threats', title: 'بررسی تهدید و جلوگیری از اشتباه فاحش',
    levels: {
      beginner: { task: 'تهدید فوری و مهرهٔ بی‌دفاع', successCue: 'می‌گویی با آخرین حرکت حریف چه تهدیدی به وجود آمده است.', destination: { lessonId: 'openings-early-queen-traps', activityId: 'openings-traps-act-review' } },
      intermediate: { task: 'دفاع‌هایی که با حرکت از دست می‌روند', successCue: 'قبل از حرکت، خانه یا مهره‌ای را که بی‌دفاع می‌ماند بررسی می‌کنی.', destination: { lessonId: 'tactics-back-rank-mate', activityId: 'tactics-backrank-act-threats' } },
      advanced: { task: 'حرکت میانی و ضدحمله', successCue: 'ایمنی تصمیم را در برابر تهدید مستقیم و ضدحمله می‌سنجی.', destination: { lessonId: 'tactics-zwischenzug-overload-interference', activityId: 'tactics-advanced-act-threats' } }
    }
  },
  {
    id: 'time', title: 'مدیریت زمان',
    levels: {
      beginner: { task: 'فرق موقعیت آشنا و تهدید تازه', successCue: 'می‌گویی کدام تصمیم ارزش فکر کردن بیشتر دارد.', destination: { lessonId: 'openings-london-repertoire', activityId: 'openings-london-act-time' } },
      intermediate: { task: 'بودجهٔ حرکت و زمان ذخیره', successCue: 'برای موقعیت عادی و بحرانی زمان متناسب در نظر می‌گیری.', destination: { lessonId: 'openings-black-e4-and-scotch', activityId: 'openings-scotch-act-time' } },
      advanced: { task: 'تصمیم بحرانی زیر فشار ساعت', successCue: 'در زمان تعیین‌شده تصمیم می‌گیری و بررسی ایمنی را از دست نمی‌دهی.', destination: { lessonId: 'tactics-calculation-and-draws', activityId: 'tactics-calc-act-time' } }
    }
  },
  {
    id: 'review', title: 'تحلیل بازی خود',
    levels: {
      beginner: { task: 'پیدا کردن یک تهدید ندیده', successCue: 'یک تصمیم مهم را بدون موتور پیدا می‌کنی.', destination: { lessonId: 'openings-early-queen-traps', activityId: 'openings-traps-act-review' } },
      intermediate: { task: 'ثبت لحظهٔ بحرانی و گزینهٔ جایگزین', successCue: 'دلیل تصمیم و گزینهٔ امن‌تر را ثبت می‌کنی.', destination: { lessonId: 'strategy-knight-vs-bishop-trades', activityId: 'strategy-kvt-act-review' } },
      advanced: { task: 'تبدیل بررسی به اقدام اصلاحی', successCue: 'نوع اشتباه و یک اقدام برای بازی بعد را مشخص می‌کنی.', destination: { lessonId: 'strategy-space-prophylaxis-attack', activityId: 'strategy-space-act-review' } }
    }
  },
  {
    id: 'engine', title: 'استفادهٔ درست از موتور',
    levels: {
      beginner: { task: 'تحلیل شخصی پیش از گزارش موتور', successCue: 'نظر خودت را پیش از خواندن گزارش ثبت می‌کنی.', destination: { lessonId: 'openings-early-queen-traps', activityId: 'openings-traps-act-review' } },
      intermediate: { task: 'مقایسهٔ ادامه‌ها پس از بازی', successCue: 'دلیل تفاوت دو ادامه را به زبان شطرنج توضیح می‌دهی.', destination: { lessonId: 'openings-italian-game', activityId: 'openings-italian-act-engine' } },
      advanced: { task: 'سنجش جدی‌ترین دفاع و ادعای نتیجه', successCue: 'ادعای برد یا مساوی را با شاهد مناسب می‌سنجی.', destination: { lessonId: 'endgames-rook-draws', activityId: 'endgames-rook-draws-act-engine' } }
    }
  }
];

export function getPracticalActivityPath(destination: ActivityDestination, lesson?: Lesson): string | null {
  if (!lesson || lesson.id !== destination.lessonId || !getActivityIds(lesson).includes(destination.activityId)) {
    return null;
  }
  return `/lesson/${encodeURIComponent(lesson.id)}?activity=${encodeURIComponent(destination.activityId)}`;
}
