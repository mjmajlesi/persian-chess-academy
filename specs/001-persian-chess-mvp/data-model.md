# Data Model: نسخه اولیه آکادمی شطرنج فارسی (MVP)

**Feature**: `001-persian-chess-mvp` | **Date**: 2026-12-23

## 1. Pillar (ستون آموزشی)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `'openings' \| 'tactics' \| 'strategy' \| 'endgames'` | Yes | شناسه یکتای ستون |
| `titleFa` | `string` | Yes | عنوان فارسی (مثلاً «تاکتیک‌ها و تکنیک‌ها») |
| `titleEn` | `string` | Yes | معادل انگلیسی برای نمایش LTR |
| `description` | `string` | Yes | توضیح کوتاه یک‌خطی برای کارت صفحه اصلی |
| `icon` | `string` | Yes | نماد مهره شطرنجی مرتبط (`♙`, `♞`, `♝`, `♜`) |
| `order` | `number` | Yes | ترتیب نمایش (1 تا 4) |

## 2. LevelRange (سطح / بازه ELO)

```ts
type LevelId = 'beginner' | 'intermediate' | 'advanced';
```

| `LevelId` | Label (FA) | ELO Range |
|-----------|------------|-----------|
| `beginner` | مبتدی | `400–799` |
| `intermediate` | متوسط | `800–1399` |
| `advanced` | پیشرفته‌تر | `1400+` |

## 3. InteractiveExample (مثال شطرنجی)

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `id` | `string` | Yes | یکتا در سطح درس |
| `title` | `string` | Yes | عنوان کوتاه مثال |
| `fen` | `string` | Yes | FEN معتبر طبق `chess.js` |
| `orientation` | `'white' \| 'black'` | Yes | رنگ پایین صفحه |
| `moves` | `ExampleMove[]` | Yes | حداقل 1 حرکت قانونی متوالی |

### ExampleMove

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `san` | `string` | Yes | حرکت به فرمت استاندارد SAN (مثلاً `Nf3`, `O-O`) |
| `note` | `string` | No | توضیح کوتاه فارسی برای این حرکت |

## 4. Exercise (تمرین تک‌حرکتی)

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `id` | `string` | Yes | یکتا در سطح کل سایت |
| `prompt` | `string` | Yes | صورت سؤال فارسی («بهترین حرکت سفید چیست؟») |
| `fen` | `string` | Yes | FEN معتبر طبق `chess.js` |
| `orientation` | `'white' \| 'black'` | Yes | معمولاً مطابق نوبت حرکت در FEN |
| `solutions` | `string[]` | Yes | حداقل 1 حرکت SAN معتبر و قانونی |
| `hint` | `string` | Yes | سرنخ فارسی کوتاه |
| `wrongFeedback` | `string` | Yes | بازخورد راهنمای حرکت اشتباه |
| `explanation` | `string` | Yes | توضیح آموزشی دلیل درستی پاسخ |
| `source` | `ContentSource` | Yes | مبدأ و مجوز تمرین (`origin` و `license` جدا از هم) |

### ContentSource (اطلاعات منبع و مجوز)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `origin` | `string` | Yes | مبدأ محتوا (مثلاً «تألیف اختصاصی آکادمی شطرنج فارسی» یا ارجاع دقیق به بازی/منبع) |
| `license` | `string` | Yes | نام مجوز محتوا (برای محتوای تألیفی درس‌ها: `CC BY-SA 4.0`؛ مجوز کد پروژه جداگانه `MIT` است) |

## 5. Lesson (درس)

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `id` | `string` | Yes | slug یکتا (برای آدرس `#/lesson/:id`) |
| `title` | `string` | Yes | عنوان فارسی درس |
| `pillarId` | `PillarId` | Yes | یکی از ۴ ستون اصلی |
| `level` | `LevelId` | Yes | یکی از ۳ سطح ELO |
| `eloRange` | `string` | Yes | بازه ELO هدف (مثلاً `400–799`) |
| `order` | `number` | Yes | ترتیب در مسیر یادگیری همان ستون |
| `estimatedMinutes` | `number` | Yes | عدد مثبت (زمان تقریبی مطالعه) |
| `prerequisites` | `string[]` | Yes | آرایه‌ای از شناسه درس‌های پیش‌نیاز (می‌تواند خالی باشد `[]`) |
| `learningObjective` | `string` | Yes | هدف یادگیری روشن و یک‌جمله‌ای |
| `intro` | `string[]` | Yes | پاراگراف‌های آموزشی فارسی خودمونی (می‌تواند شامل نشانه‌گذاری ساده اصطلاحات LTR باشد) |
| `examples` | `InteractiveExample[]` | Yes | حداقل 1 مثال تعاملی (مگر با `structuralException`) |
| `exercises` | `Exercise[]` | Yes | حداقل 1 تمرین تک‌حرکتی (مگر با `structuralException`) |
| `commonMistakes` | `string[]` | Yes | حداقل 1 اشتباه رایج (مگر با `structuralException`) |
| `summary` | `string[]` | Yes | نکات کوتاه جمع‌بندی / قانون طلایی |
| `source` | `ContentSource` | Yes | مبدأ و مجوز درس (`origin` و `license` جدا از هم) |
| `structuralException` | `string` | No | دلیل مستند در صورت نبودن هر یک از مؤلفه‌های یادگیری فعال |

## 6. GlossaryTerm (مدخل واژه‌نامه)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `string` | Yes | شناسه یکتا |
| `termFa` | `string` | Yes | اصطلاح فارسی (مثلاً «چنگال») |
| `termEn` | `string` | Yes | معادل انگلیسی (مثلاً `Fork`) — نمایش LTR |
| `definition` | `string` | Yes | توضیح ساده فارسی |
| `notationExample` | `string` | No | نمونه نمادگذاری LTR (مثلاً `Nf3+`) |
| `relatedLessonId` | `string` | No | لینک به درس مرتبط در صورت وجود |

## 7. UserProgress (وضعیت پیشرفت کاربر — ذخیره محلی)

کلید ذخیره‌سازی: `persian-chess-academy:progress:v1`

```ts
interface UserProgress {
  version: 1;
  completedLessons: string[];   // آرایه‌ای از lesson.id
  solvedExercises: string[];    // آرایه‌ای از exercise.id
  lastLessonId: string | null;  // آخرین درس بازدیدشده
}
```

### State Transitions (تغییر وضعیت پیشرفت)

1. **باز کردن درس:** `lastLessonId = lesson.id`
2. **تکمیل دستی درس:** افزودن `lesson.id` به `completedLessons` (idempotent — بدون تکرار)
3. **حل درست تمرین:**
   - افزودن `exercise.id` به `solvedExercises`
   - اگر همه تمرین‌های `lesson.exercises` در `solvedExercises` باشند ← افزودن خودکار `lesson.id` به `completedLessons`
4. **بازنشانی پیشرفت:** بازگشت به `{ version: 1, completedLessons: [], solvedExercises: [], lastLessonId: null }` پس از تأیید کاربر.

## 8. نقشه ۱۲ درس اولیه MVP

| ستون | مبتدی (`400–799`) | متوسط (`800–1399`) | پیشرفته‌تر (`1400+`) |
|------|-------------------|-------------------|---------------------|
| **گشایش‌ها** | کنترل مرکز و توسعه مهره‌ها | گشایش ایتالیایی و ایده‌های آن | درک ساختار پیاده در گشایش سیسیلی |
| **تاکتیک‌ها** | چنگال (Fork) — حمله هم‌زمان | میخ‌کوب (Pin) و بهره‌برداری از آن | حمله کشف‌دار و کیش دوگانه |
| **استراتژی‌ها** | امنیت شاه و قلعه رفتن به‌موقع | ستون باز و تسلط با رخ | خانه‌های ضعیف و پایگاه (Outpost) |
| **آخر بازی‌ها** | مات با دو رخ و شاه | تقابل شاه‌ها (Opposition) | آخر بازی رخ: موقعیت لوچنا (Lucena) |
