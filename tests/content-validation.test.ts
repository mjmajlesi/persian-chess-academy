import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/data/lessons';
import { LEVELS } from '../src/data/levels';
import { PILLARS } from '../src/data/pillars';
import { GLOSSARY } from '../src/data/glossary';
import type { ContentSource, Lesson } from '../src/types/chess-content';

const VALID_PILLAR_IDS = new Set(PILLARS.map((pillar) => pillar.id));
const VALID_LEVEL_IDS = new Set(LEVELS.map((level) => level.id));
const LEVEL_BY_ID = new Map(LEVELS.map((level) => [level.id, level]));

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function assertValidSource(source: ContentSource | undefined, label: string) {
  expect(source, `${label}: missing source object`).toBeDefined();
  expect(isNonEmptyString(source?.origin), `${label}: source.origin must be non-empty`).toBe(true);
  expect(isNonEmptyString(source?.license), `${label}: source.license must be non-empty`).toBe(true);
}

function validateLessons(lessons: Lesson[]) {
  const seenLessonIds = new Set<string>();
  const seenExerciseIds = new Set<string>();
  const seenOrdersByPillar = new Map<string, Set<number>>();
  const allLessonIds = new Set(lessons.map((lesson) => lesson.id));

  for (const lesson of lessons) {
    const label = `Lesson(${lesson.id || 'unnamed'})`;

    // Required metadata
    expect(isNonEmptyString(lesson.id), `${label}: id must be non-empty`).toBe(true);
    expect(isNonEmptyString(lesson.title), `${label}: title must be non-empty`).toBe(true);
    expect(VALID_PILLAR_IDS.has(lesson.pillarId), `${label}: invalid pillarId "${lesson.pillarId}"`).toBe(true);
    expect(VALID_LEVEL_IDS.has(lesson.level), `${label}: invalid level "${lesson.level}"`).toBe(true);
    expect(
      lesson.eloRange === LEVEL_BY_ID.get(lesson.level)?.eloRange,
      `${label}: eloRange "${lesson.eloRange}" must match level "${lesson.level}"`
    ).toBe(true);
    expect(
      typeof lesson.order === 'number' && Number.isInteger(lesson.order) && lesson.order > 0,
      `${label}: order must be a positive integer`
    ).toBe(true);
    expect(
      typeof lesson.estimatedMinutes === 'number' && lesson.estimatedMinutes > 0,
      `${label}: estimatedMinutes must be a positive number`
    ).toBe(true);
    expect(isNonEmptyString(lesson.learningObjective), `${label}: learningObjective must be non-empty`).toBe(true);
    expect(Array.isArray(lesson.prerequisites), `${label}: prerequisites must be an array`).toBe(true);

    // Structured source (origin + license)
    assertValidSource(lesson.source, label);
    expect(lesson.intro.length, `${label}: missing introductory content`).toBeGreaterThan(0);
    if (!isNonEmptyString(lesson.structuralException)) {
      expect(lesson.examples.length, `${label}: missing interactive board/example`).toBeGreaterThan(0);
      expect(lesson.exercises.length, `${label}: missing interactive exercise`).toBeGreaterThan(0);
      expect(lesson.commonMistakes.some(isNonEmptyString), `${label}: missing common mistakes`).toBe(true);
      expect(lesson.summary.some(isNonEmptyString), `${label}: missing summary`).toBe(true);
    }

    // Duplicate lesson id
    expect(seenLessonIds.has(lesson.id), `${label}: duplicate lesson id`).toBe(false);
    seenLessonIds.add(lesson.id);

    // Duplicate order inside the same pillar
    const orders = seenOrdersByPillar.get(lesson.pillarId) ?? new Set<number>();
    expect(orders.has(lesson.order), `${label}: duplicate order ${lesson.order} in pillar "${lesson.pillarId}"`).toBe(
      false
    );
    orders.add(lesson.order);
    seenOrdersByPillar.set(lesson.pillarId, orders);

    // Existing prerequisites (no dangling references)
    for (const prereqId of lesson.prerequisites) {
      expect(prereqId !== lesson.id, `${label}: lesson cannot depend on itself`).toBe(true);
      expect(allLessonIds.has(prereqId), `${label}: missing prerequisite lesson "${prereqId}"`).toBe(true);
    }

    // Validate interactive examples (FEN + legal SAN sequence)
    for (const example of lesson.examples) {
      const exampleLabel = `${label}/Example(${example.id})`;
      const chess = new Chess();
      expect(() => chess.load(example.fen), `${exampleLabel}: invalid FEN "${example.fen}"`).not.toThrow();
      expect(example.moves.length, `${exampleLabel}: must include at least 1 move`).toBeGreaterThan(0);

      for (const [moveIdx, move] of example.moves.entries()) {
        expect(
          () => chess.move(move.san, { strict: true }),
          `${exampleLabel}: illegal SAN "${move.san}" at move index ${moveIdx}`
        ).not.toThrow();
      }
    }

    // Validate exercises (source, unique id, FEN + legal solution SANs)
    for (const exercise of lesson.exercises) {
      const exLabel = `${label}/Exercise(${exercise.id})`;
      expect(isNonEmptyString(exercise.id), `${exLabel}: id must be non-empty`).toBe(true);
      expect(seenExerciseIds.has(exercise.id), `${exLabel}: duplicate exercise id`).toBe(false);
      seenExerciseIds.add(exercise.id);

      assertValidSource(exercise.source, exLabel);

      const baseChess = new Chess();
      expect(() => baseChess.load(exercise.fen), `${exLabel}: invalid FEN "${exercise.fen}"`).not.toThrow();
      expect(exercise.solutions.length, `${exLabel}: must include at least 1 solution`).toBeGreaterThan(0);

      for (const solutionSan of exercise.solutions) {
        const testChess = new Chess(exercise.fen);
        expect(
          () => testChess.move(solutionSan, { strict: true }),
          `${exLabel}: illegal solution SAN "${solutionSan}"`
        ).not.toThrow();
      }
    }
  }
}

function makeValidLesson(overrides: Partial<Lesson> = {}): Lesson {
  return {
    id: 'sample-lesson',
    title: 'درس نمونه',
    pillarId: 'openings',
    level: 'beginner',
    eloRange: '400–799',
    order: 1,
    estimatedMinutes: 8,
    prerequisites: [],
    learningObjective: 'آشنایی با ساختار معتبر درس',
    intro: ['متن نمونه'],
    examples: [
      {
        id: 'ex-1',
        title: 'مثال اول',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'white',
        moves: [{ san: 'e4' }, { san: 'e5' }]
      }
    ],
    exercises: [
      {
        id: 'quiz-1',
        prompt: 'حرکت اول چیست؟',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'white',
        solutions: ['e4'],
        hint: 'پیاده جلوی شاه',
        wrongFeedback: 'تلاش دوباره',
        explanation: 'کنترل مرکز',
        source: {
          origin: 'نمونه تست اعتبارسنجی',
          license: 'CC BY-SA 4.0'
        }
      }
    ],
    commonMistakes: ['اشتباه نمونه'],
    summary: ['جمع‌بندی نمونه'],
    source: {
      origin: 'نمونه تست اعتبارسنجی',
      license: 'CC BY-SA 4.0'
    },
    ...overrides
  };
}

describe('Lesson content validation (authored lessons)', () => {
  it('validates all authored lessons', () => {
    validateLessons(ALL_LESSONS);
  });

  it('covers all twelve pillar/level combinations', () => {
    expect(PILLARS).toHaveLength(4);
    expect(LEVELS).toHaveLength(3);
    for (const pillar of PILLARS) {
      for (const level of LEVELS) {
        expect(
          ALL_LESSONS.some((lesson) => lesson.pillarId === pillar.id && lesson.level === level.id),
          `Missing lesson for ${pillar.id}/${level.id}`
        ).toBe(true);
      }
    }
  });

  it('links glossary entries to existing lessons', () => {
    const ids = new Set(ALL_LESSONS.map((lesson) => lesson.id));
    for (const term of GLOSSARY) {
      if (term.relatedLessonId) {
        expect(ids.has(term.relatedLessonId), `Glossary(${term.id}): missing related lesson`).toBe(true);
      }
    }
  });

  it('accepts a valid synthetic lesson', () => {
    expect(() => validateLessons([makeValidLesson()])).not.toThrow();
  });

  it('requires active-learning sections unless there is a documented exception', () => {
    const lesson = makeValidLesson({ exercises: [], structuralException: '   ' });
    expect(() => validateLessons([lesson])).toThrow(/missing interactive exercise/i);
    lesson.structuralException = 'Structural exception for this synthetic example';
    expect(() => validateLessons([lesson])).not.toThrow();
  });

  it('rejects an invalid FEN', () => {
    const lesson = makeValidLesson({
      examples: [
        {
          id: 'bad-fen',
          title: 'FEN نامعتبر',
          fen: 'not-a-valid-fen',
          orientation: 'white',
          moves: [{ san: 'e4' }]
        }
      ]
    });
    expect(() => validateLessons([lesson])).toThrow(/invalid FEN/i);
  });

  it('rejects an illegal example SAN move and illegal exercise solution', () => {
    const badExampleLesson = makeValidLesson({
      examples: [
        {
          id: 'bad-move',
          title: 'حرکت غیرقانونی',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          orientation: 'white',
          moves: [{ san: 'e5' }]
        }
      ]
    });
    expect(() => validateLessons([badExampleLesson])).toThrow(/illegal SAN/i);

    const badExerciseLesson = makeValidLesson({
      exercises: [
        {
          ...makeValidLesson().exercises[0],
          solutions: ['Qxe8#']
        }
      ]
    });
    expect(() => validateLessons([badExerciseLesson])).toThrow(/illegal solution SAN/i);
  });

  it('rejects duplicate lesson IDs and duplicate order within the same pillar', () => {
    const first = makeValidLesson({ id: 'dup-id', order: 1 });
    const second = makeValidLesson({
      id: 'dup-id',
      order: 2,
      exercises: [{ ...first.exercises[0], id: 'quiz-2' }]
    });
    expect(() => validateLessons([first, second])).toThrow(/duplicate lesson id/i);

    const orderA = makeValidLesson({ id: 'lesson-a', order: 1 });
    const orderB = makeValidLesson({
      id: 'lesson-b',
      order: 1,
      exercises: [{ ...orderA.exercises[0], id: 'quiz-b' }]
    });
    expect(() => validateLessons([orderA, orderB])).toThrow(/duplicate order/i);
  });

  it('rejects a missing prerequisite lesson', () => {
    const lesson = makeValidLesson({ prerequisites: ['does-not-exist'] });
    expect(() => validateLessons([lesson])).toThrow(/missing prerequisite/i);
  });

  it('rejects empty source fields on lesson or exercise', () => {
    const emptyLessonOrigin = makeValidLesson({
      source: { origin: '   ', license: 'CC BY-SA 4.0' }
    });
    expect(() => validateLessons([emptyLessonOrigin])).toThrow(/source\.origin/i);

    const emptyExerciseLicense = makeValidLesson({
      exercises: [
        {
          ...makeValidLesson().exercises[0],
          source: { origin: 'تألیف اختصاصی', license: '' }
        }
      ]
    });
    expect(() => validateLessons([emptyExerciseLicense])).toThrow(/source\.license/i);
  });
});
