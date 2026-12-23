# Contracts: Interface & Content Contracts (MVP)

**Feature**: `001-persian-chess-mvp` | **Date**: 2026-12-23

این پروژه بدون بک‌اند است؛ بنابراین قراردادهای اصلی آن شامل **قراردادهای مسیریابی رابط کاربری (UI Routes)**، **قرارداد متن ترکیبی RTL/LTR** و **قرارداد اعتبارسنجی تمرین و پیشرفت** هستند.

## 1. قرارداد مسیریابی (Client-Side Routes)

تمام مسیرها با `HashRouter` پیاده می‌شوند تا روی میزبانی استاتیک ساده بدون تنظیم سرور کار کنند:

| Route | Page | Purpose |
|-------|------|---------|
| `#/` | `HomePage` | معرفی چهار ستون، انتخاب سطح ELO، دکمه «ادامه یادگیری»، نمایش درصد پیشرفت |
| `#/pillar/:pillarId` | `PillarPage` | فهرست مرتب‌شده درس‌های یک ستون با فیلتر سطح ELO و وضعیت تکمیل |
| `#/lesson/:lessonId` | `LessonPage` | نمایش کامل درس (فراداده‌ها، متن RTL/LTR، مثال تعاملی، تمرین، اشتباه‌های رایج، جمع‌بندی، دکمه تکمیل و لینک درس قبلی/بعدی) |
| `#/glossary` | `GlossaryPage` | واژه‌نامه ساده فارسی/انگلیسی و راهنمای نمادگذاری استاندارد با جستجو |
| `*` | `NotFoundPage` | صفحه راهنمای ۴۰۴ فارسی با لینک بازگشت به خانه و چهار ستون |

## 2. قرارداد متن ترکیبی RTL/LTR

در فایل‌های محتوا، برای نوشتن متن فارسی همراه با اصطلاحات انگلیسی یا حرکات شطرنجی از نشانه‌گذاری ساده درون‌متنی استفاده می‌شود:
- هر بخش قرارگرفته بین بک‌تیک `` `...` `` (مثلاً `` `1. e4 e5 2. Nf3` `` یا `` `Fork` `` یا `` `O-O` ``) توسط کامپوننت `RichText` به‌عنوان عنصر LTR ایزوله‌شده با فونت انگلیسی/تک‌عرض (`<bdi dir="ltr" class="ltr-token">...</bdi>`) رندر می‌شود.
- این کار تضمین می‌کند نویسنده محتوا بدون نوشتن HTML خام داخل درس‌ها، خوانایی کامل متن ترکیبی را حفظ کند.

## 3. قرارداد ارزیابی تمرین تک‌حرکتی (`evaluateExerciseMove`)

```ts
type MoveEvaluationResult =
  | { status: 'illegal' }
  | { status: 'wrong'; message: string }
  | { status: 'correct'; san: string; explanation: string };

function evaluateExerciseMove(
  exercise: Exercise,
  from: string,
  to: string,
  promotion?: 'q' | 'r' | 'b' | 'n'
): MoveEvaluationResult;
```

- اگر حرکت `(from, to)` در موقعیت `exercise.fen` طبق `chess.js` غیرقانونی باشد ← `{ status: 'illegal' }`.
- اگر حرکت قانونی باشد ولی `move.san` (بدون در نظر گرفتن تفاوت جزئی `+`/`#` در انتها) با هیچ‌یک از `exercise.solutions` برابر نباشد ← `{ status: 'wrong', message: exercise.wrongFeedback }`.
- اگر با یکی از `exercise.solutions` برابر باشد ← `{ status: 'correct', san: move.san, explanation: exercise.explanation }`.

## 4. قرارداد لایه پیشرفت (`progress.ts`)

```ts
interface ProgressStore {
  load(): UserProgress;
  markLessonVisited(lessonId: string): UserProgress;
  markLessonCompleted(lessonId: string): UserProgress;
  markExerciseSolved(lesson: Lesson, exerciseId: string): UserProgress;
  reset(): UserProgress;
}
```

- هیچ متدی نباید در صورت مسدود بودن `localStorage` یا خراب بودن JSON ذخیره‌شده خطا (throw) ایجاد کند.
- متد `markExerciseSolved` در صورت تکمیل شدن تمام تمرین‌های یک درس، به‌صورت خودکار همان درس را در `completedLessons` ثبت می‌کند.
