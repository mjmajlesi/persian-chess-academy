# Implementation Plan: نسخه اولیه آکادمی شطرنج فارسی (MVP)

**Branch**: `001-persian-chess-mvp` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-persian-chess-mvp/spec.md`

## Summary

ساخت یک وب‌اپلیکیشن آموزش شطرنج فارسی کاملاً رایگان، راست‌به‌چپ (RTL) و بدون نیاز به بک‌اند یا ثبت‌نام، حول چهار ستون اصلی (گشایش‌ها، تاکتیک‌ها و تکنیک‌ها، استراتژی‌ها، آخر بازی‌ها) و سه سطح ELO (`400–799`، `800–1399`، `1400+`) با ۱۲ درس اولیه کامل. پیاده‌سازی با **React 19 + TypeScript + Vite + HashRouter + `chess.js` + صفحه‌شطرنج SVG تعاملی اختصاصی + `localStorage`** و اعتبارسنجی خودکار تمام داده‌های شطرنجی با **Vitest**.

## Technical Context

**Language/Version**: TypeScript 5.x + React 19 (Node.js `v22.23.4`, npm `11.17.0`)

**Primary Dependencies**: `react`, `react-dom`, `react-router-dom` (HashRouter), `chess.js`

**Storage**: فایل‌های استاتیک TypeScript برای محتوای ۱۲ درس و واژه‌نامه؛ `localStorage` (با fallback ایمن در حافظه) برای پیشرفت کاربر

**Testing**: Vitest (تست منطق تمرین، ذخیره پیشرفت و اعتبارسنجی خودکار ۱۰۰٪ FENها و حرکات ۱۲ درس) + `tsc --noEmit` + `vite build`

**Target Platform**: مرورگرهای مدرن موبایل (از عرض `360px`) و دسکتاپ (`1280px+`)، میزبانی استاتیک بدون سرور

**Project Type**: Single-project static web application (SPA)

**Performance Goals**: بارگذاری اولیه سبک و فوری، پاسخ‌دهی آنی به کلیک حرکت‌ها و فیلترها بدون تأخیر محسوس

**Constraints**: کاملاً رایگان، بدون ثبت‌نام/بک‌اند در MVP، RTL درجه‌یک با ایزوله‌سازی کامل LTR برای نمادهای شطرنجی، موبایل‌فرست بدون اسکرول افقی

**Scale/Scope**: ۴ ستون آموزشی، ۳ سطح ELO، ۱۲ درس کامل (۳ درس در هر ستون: ۱ مبتدی، ۱ متوسط، ۱ پیشرفته‌تر)، واژه‌نامه اولیه و پیگیری پیشرفت محلی

## Constitution Check

*GATE: Passed before Phase 0 research and verified again after Phase 1 design.*

| اصل منشور | وضعیت | نحوه رعایت در طراحی |
|-----------|-------|----------------------|
| I. آموزش رایگان و ساختار چهارستونی | PASS | بدون بک‌اند، بدون ثبت‌نام و بدون پرداخت؛ چهار ستون `openings`, `tactics`, `strategy`, `endgames` در ساختار داده و ناوبری |
| II. فارسی و RTL درجه‌یک با ایزوله‌سازی LTR | PASS | `<html lang="fa" dir="rtl">`، فونت فارسی، کامپوننت `RichText` با `<bdi dir="ltr">` برای تمام اصطلاحات و حرکات شطرنجی، شبکه صفحه‌شطرنج با `dir="ltr"` |
| III. سطح‌بندی واقعی و مسیر یادگیری پیوسته | PASS | فراداده‌های الزامی در تایپ `Lesson` و بررسی خودکار آن در تست‌ها؛ توزیع ۴ درس در هر سطح و لینک پیش‌نیازها |
| IV. یادگیری فعال و تعاملی | PASS | مثال تعاملی گام‌به‌گام، تمرین تک‌حرکتی با بررسی `chess.js` و بازخورد، اشتباه‌های رایج و جمع‌بندی کوتاه در هر ۱۲ درس |
| V. سادگی معماری و توسعه بر پایه Spec | PASS | یک پروژه Vite تک‌لایه بدون وابستگی اضافی، بدون دیتابیس یا سرور؛ ذخیره محلی با `localStorage` |

## Project Structure

### Documentation (this feature)

```text
specs/001-persian-chess-mvp/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── content-and-ui-contracts.md
├── checklists/
│   └── requirements.md
└── spec.md
```

### Source Code (repository root)

```text
index.html
package.json
tsconfig.json
vite.config.ts
src/
├── main.tsx
├── App.tsx
├── index.css                    # توکن‌های طراحی، تایپوگرافی RTL/LTR و ریسپانسیو
├── types/
│   └── chess-content.ts         # تایپ‌های Pillar, Lesson, Exercise, GlossaryTerm, UserProgress
├── lib/
│   ├── exercise.ts              # evaluateExerciseMove با chess.js
│   └── progress.ts              # مدیریت localStorage با fallback ایمن
├── components/
│   ├── Layout.tsx               # هدر، ناوبری ۴ ستون + واژه‌نامه، فوتر
│   ├── RichText.tsx             # رندر متن فارسی همراه با ایزوله‌سازی LTR توکن‌های `` `...` ``
│   ├── ChessBoard.tsx           # صفحه‌شطرنج SVG تعاملی واکنش‌گرا (click-to-move + نمایش حرکت)
│   ├── MoveViewer.tsx           # کنترل‌های شروع/قبلی/بعدی/پایان و فهرست حرکات مثال
│   └── ExercisePanel.tsx        # تمرین تک‌حرکتی با راهنمایی، بازخورد و بازنشانی
├── pages/
│   ├── HomePage.tsx
│   ├── PillarPage.tsx
│   ├── LessonPage.tsx
│   ├── GlossaryPage.tsx
│   └── NotFoundPage.tsx
└── data/
    ├── pillars.ts
    ├── levels.ts
    ├── glossary.ts
    └── lessons/
        ├── index.ts
        ├── openings.ts          # ۳ درس گشایش‌ها (مبتدی، متوسط، پیشرفته‌تر)
        ├── tactics.ts           # ۳ درس تاکتیک‌ها (مبتدی، متوسط، پیشرفته‌تر)
        ├── strategy.ts          # ۳ درس استراتژی‌ها (مبتدی، متوسط، پیشرفته‌تر)
        └── endgames.ts          # ۳ درس آخر بازی‌ها (مبتدی، متوسط، پیشرفته‌تر)
tests/
├── content-validation.test.ts   # اعتبارسنجی خودکار تمام ۱۲ درس و FEN/حرکات با chess.js
├── exercise.test.ts             # تست ارزیابی تمرین‌های تک‌حرکتی
└── progress.test.ts             # تست ذخیره پیشرفت و fallback نبود localStorage
```

**Structure Decision**: ساختار تک‌پروژه‌ای `src/` و `tests/` (ساده‌ترین گزینه مناسب برای SPA استاتیک بدون بک‌اند).

## Complexity Tracking

هیچ نقضی در Constitution Check وجود ندارد؛ بنابراین نیازی به توجیه پیچیدگی اضافه نیست.
