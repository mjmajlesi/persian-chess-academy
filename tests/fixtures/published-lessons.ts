import type { Lesson, LevelId, PillarId } from '../../src/types/chess-content';

// Frozen from the published curriculum at 65d565f. Do not generate from ALL_LESSONS.
const rows: readonly (readonly [string, string, PillarId, LevelId, string])[] = [
  ['openings-center-and-development', 'کنترل مرکز و توسعه مهره‌ها', 'openings', 'beginner', 'openings-center-quiz-1'],
  ['openings-italian-game', 'گشایش ایتالیایی و ایده‌های آن', 'openings', 'intermediate', 'openings-italian-quiz-1'],
  ['openings-sicilian-structure', 'درک ساختار پیاده در گشایش سیسیلی', 'openings', 'advanced', 'openings-sicilian-quiz-1'],
  ['tactics-fork', 'چنگال (`Fork`) — حمله هم‌زمان به دو هدف', 'tactics', 'beginner', 'tactics-fork-quiz-1'],
  ['tactics-pin', 'میخ‌کوب (`Pin`) و بهره‌برداری از آن', 'tactics', 'intermediate', 'tactics-pin-quiz-1'],
  ['tactics-discovered-attack', 'حمله کشف‌دار و کیش دوگانه', 'tactics', 'advanced', 'tactics-discovered-quiz-1'],
  ['strategy-king-safety', 'امنیت شاه و قلعه رفتن به‌موقع', 'strategy', 'beginner', 'strategy-king-safety-quiz-1'],
  ['strategy-open-file', 'ستون باز و تسلط با رخ', 'strategy', 'intermediate', 'strategy-open-file-quiz-1'],
  ['strategy-outpost', 'خانه‌های ضعیف و پایگاه (`Outpost`)', 'strategy', 'advanced', 'strategy-outpost-quiz-1'],
  ['endgames-two-rooks-mate', 'مات با دو رخ و شاه (مات نردبانی)', 'endgames', 'beginner', 'endgames-two-rooks-quiz-1'],
  ['endgames-opposition', 'تقابل شاه‌ها (`Opposition`)', 'endgames', 'intermediate', 'endgames-opposition-quiz-1'],
  ['endgames-lucena', 'آخر بازی رخ: موقعیت لوچنا (`Lucena`)', 'endgames', 'advanced', 'endgames-lucena-quiz-1']
];

export const PUBLISHED_LESSONS = rows.map(([id, title, pillarId, level, exerciseId]) => ({
  id, title, pillarId, level, exerciseId, route: `#/lesson/${id}`
}));

export const PUBLISHED_PROGRESS = {
  version: 1,
  completedLessons: [PUBLISHED_LESSONS[0].id],
  solvedExercises: [PUBLISHED_LESSONS[0].exerciseId],
  lastLessonId: PUBLISHED_LESSONS[0].id
} as const;

const source = { origin: 'Test fixture', license: 'CC BY-SA 4.0' };

// Isolate the progress tests from content changes without changing the saved IDs.
export const PUBLISHED_PROGRESS_LESSON: Lesson = {
  ...PUBLISHED_LESSONS[0],
  eloRange: '400–799',
  order: 1,
  estimatedMinutes: 1,
  prerequisites: [],
  learningObjective: 'Test fixture',
  intro: [],
  examples: [],
  exercises: [{
    id: PUBLISHED_LESSONS[0].exerciseId,
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    orientation: 'white',
    solutions: ['e4'],
    prompt: 'Test fixture',
    hint: 'Test fixture',
    wrongFeedback: 'Test fixture',
    explanation: 'Test fixture',
    source
  }],
  commonMistakes: [],
  summary: [],
  source
};
