import { describe, expect, it } from 'vitest';
import { getActivityIds, REQUIRED_TOPICS } from '../src/data/curriculum';
import { ALL_LESSONS } from '../src/data/lessons';
import { LEVELS } from '../src/data/levels';
import { PILLARS } from '../src/data/pillars';
import { GLOSSARY } from '../src/data/glossary';
import { loadPosition, replayLine } from '../src/lib/replay-line';
import { getPracticalActivityPath, PRACTICAL_SKILLS } from '../src/data/practical-skills';
import type { ContentSource, Lesson } from '../src/types/chess-content';
import { validateExpansionContent, validateReleaseShape } from './curriculum-validation';
import { SAMPLE_OPENING } from './fixtures/curriculum-sample';
import { PUBLISHED_LESSONS } from './fixtures/published-lessons';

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
  const allById = new Map(lessons.map((lesson) => [lesson.id, lesson]));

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
      expect(lesson.commonMistakes.some((mistake) =>
        isNonEmptyString(mistake.explanation)
      ), `${label}: missing common mistakes`).toBe(true);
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
      const prerequisite = allById.get(prereqId);
      if (!prerequisite) throw new Error(`${label}: missing prerequisite lesson "${prereqId}"`);
      expect(prerequisite.pillarId, `${label}: prerequisite in another pillar`).toBe(lesson.pillarId);
      expect(prerequisite.order, `${label}: prerequisite must precede lesson`).toBeLessThan(lesson.order);
      expect(LEVEL_BY_ID.get(prerequisite.level)!.order, `${label}: prerequisite at a higher level`)
        .toBeLessThanOrEqual(LEVEL_BY_ID.get(lesson.level)!.order);
    }

    // Validate interactive examples (FEN + legal SAN sequence)
    for (const example of lesson.examples) {
      replayLine({ ...example, id: `${label}/Example(${example.id})` });
    }

    // Validate exercises (source, unique id, FEN + legal solution SANs)
    for (const exercise of lesson.exercises) {
      const exLabel = `${label}/Exercise(${exercise.id})`;
      expect(isNonEmptyString(exercise.id), `${exLabel}: id must be non-empty`).toBe(true);
      expect(seenExerciseIds.has(exercise.id), `${exLabel}: duplicate exercise id`).toBe(false);
      seenExerciseIds.add(exercise.id);

      assertValidSource(exercise.source, exLabel);
      for (const field of ['prompt', 'hint', 'wrongFeedback', 'explanation'] as const) {
        expect(isNonEmptyString(exercise[field]), `${exLabel}: missing ${field}`).toBe(true);
      }

      expect(() => loadPosition(exercise.fen), `${exLabel}: invalid FEN "${exercise.fen}"`).not.toThrow();
      expect(exercise.solutions.length, `${exLabel}: must include at least 1 solution`).toBeGreaterThan(0);

      for (const solutionSan of exercise.solutions) {
        const testChess = loadPosition(exercise.fen);
        expect(
          () => {
            if (solutionSan === '--') throw new Error('null move');
            const result = testChess.move(solutionSan, { strict: true });
            expect(result.san.replace(/[+#]$/, '')).toBe(solutionSan.replace(/[+#]$/, ''));
          },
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
    commonMistakes: [{
      kind: 'conceptual', id: 'sample-mistake', title: 'اشتباه نمونه',
      explanation: 'متن نمونه', withoutBoardReason: 'نکتهٔ کلی است.'
    }],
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
    validateReleaseShape(ALL_LESSONS);
    validateExpansionContent(ALL_LESSONS, REQUIRED_TOPICS);
    expect(ALL_LESSONS.flatMap(({ examples }) => examples).length).toBeGreaterThanOrEqual(72);
    expect(ALL_LESSONS.flatMap(({ exercises }) => exercises).length).toBeGreaterThanOrEqual(108);
    expect(ALL_LESSONS.flatMap(({ openingBranches }) => openingBranches ?? []).length).toBeGreaterThanOrEqual(27);
    expect(ALL_LESSONS.flatMap(({ commonMistakes }) => commonMistakes)
      .filter(({ kind }) => kind === 'position').length).toBeGreaterThanOrEqual(45);
  });

  it('keeps the identity, route and exercise IDs of all twelve published lessons', () => {
    expect(PUBLISHED_LESSONS).toHaveLength(12);
    for (const published of PUBLISHED_LESSONS) {
      const lesson = ALL_LESSONS.find(({ id }) => id === published.id);
      expect(lesson, published.route).toMatchObject({
        title: published.title, level: published.level, pillarId: published.pillarId
      });
      expect(lesson?.exercises.map(({ id }) => id), published.route).toContain(published.exerciseId);
    }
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
    expect(() => validateLessons([badExampleLesson])).toThrow(/illegal or noncanonical SAN/i);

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

describe('curriculum expansion gate', () => {
  const topics = {
    [SAMPLE_OPENING.id]: [
      { id: 'synthetic-line', title: 'Synthetic line' },
      { id: 'synthetic-transfer', title: 'Synthetic transfer' }
    ]
  };
  const firstBranch = SAMPLE_OPENING.openingBranches![0];

  it('accepts a complete synthetic opening with three branches, two mistakes and distinct exercises', () => {
    validateLessons([SAMPLE_OPENING]);
    validateExpansionContent([SAMPLE_OPENING], topics);
  });

  it('rejects a missing lesson and an uneven final distribution', () => {
    expect(() => validateReleaseShape(ALL_LESSONS.slice(1))).toThrow(/catalog size/);
    const [first, ...rest] = ALL_LESSONS;
    expect(() => validateReleaseShape([{ ...first, level: 'advanced' }, ...rest])).toThrow(/openings\/beginner count/);
  });

  it('rejects too few branches and distinct branches at only one decision', () => {
    const [first, second, third] = SAMPLE_OPENING.openingBranches!;
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, openingBranches: [first, second] }], topics))
      .toThrow(/too few opening branches/);
    const altered = { ...third, decisionPly: 1, moves: [{ san: 'd5' }, { san: 'exd5' }] };
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, openingBranches: [first, second, altered] }], topics))
      .toThrow(/too few distinct decision positions/);
  });

  it('rejects duplicate deviations, an illegal branch continuation and an invalid branch exercise reference', () => {
    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, openingBranches: [...SAMPLE_OPENING.openingBranches!, { ...firstBranch, id: 'duplicate' }]
    }], topics)).toThrow(/duplicate opening deviation/);

    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, openingBranches: [
        { ...firstBranch, moves: [{ san: 'c5' }, { san: 'Qh6' }] }, ...SAMPLE_OPENING.openingBranches!.slice(1)
      ]
    }], topics)).toThrow(/branch-one.*ply 2.*SAN/);

    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, exercises: [
        { ...SAMPLE_OPENING.exercises[0], branchId: 'missing' }, ...SAMPLE_OPENING.exercises.slice(1)
      ]
    }], topics)).toThrow(/unknown opening branch/);
  });

  it('rejects overlaps at intermediate branch positions even if the clocks differ', () => {
    const shared = 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 99 40';
    const lesson = { ...SAMPLE_OPENING, exercises: [
      { ...SAMPLE_OPENING.exercises[0], fen: shared }, ...SAMPLE_OPENING.exercises.slice(1)
    ] };
    expect(() => validateExpansionContent([lesson], topics)).toThrow(/overlaps an example or branch snapshot/);
  });

  it('rejects conceptual mistakes without a reason', () => {
    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING,
      commonMistakes: [...SAMPLE_OPENING.commonMistakes, {
        kind: 'conceptual', id: 'missing-reason', title: 'نمونه', explanation: 'متن', withoutBoardReason: ' '
      }]
    }], topics)).toThrow(/withoutBoardReason/);
  });

  it('rejects uncovered, unknown or ambiguous subtopic evidence', () => {
    const coverage = SAMPLE_OPENING.coverage!;
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: coverage.slice(0, 1) }], topics))
      .toThrow(/uncovered topic/);
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: [
      ...coverage, { ...coverage[0], topicId: 'unknown' }
    ] }], topics)).toThrow(/unknown topic/);
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: [
      coverage[0], { ...coverage[0], topicId: coverage[1].topicId }
    ] }], topics)).toThrow(/distinct evidence/);
  });

  it('shows five skills at every level and resolves links only to existing activity IDs', () => {
    expect(PRACTICAL_SKILLS).toHaveLength(5);
    const pillars = new Set<string>();
    for (const skill of PRACTICAL_SKILLS) {
      expect(Object.keys(skill.levels).sort()).toEqual(LEVELS.map(({ id }) => id).sort());
      for (const level of LEVELS) {
        const destination = skill.levels[level.id].destination;
        const lesson = ALL_LESSONS.find(({ id }) => id === destination.lessonId);
        expect(getPracticalActivityPath(destination, lesson), `${skill.id}/${level.id}`).not.toBeNull();
        pillars.add(lesson!.pillarId);
      }
    }
    expect(pillars).toEqual(VALID_PILLAR_IDS);
    expect(getActivityIds(SAMPLE_OPENING)).toContain('practice-anchor');
    expect(getPracticalActivityPath({ lessonId: SAMPLE_OPENING.id, activityId: 'practice-anchor' }, SAMPLE_OPENING))
      .toBe('/lesson/curriculum-sample?activity=practice-anchor');
    expect(getPracticalActivityPath({ lessonId: SAMPLE_OPENING.id, activityId: 'unknown' }, SAMPLE_OPENING)).toBeNull();
    expect(getPracticalActivityPath({ lessonId: 'unpublished', activityId: 'practice-anchor' })).toBeNull();
  });
});

describe('audited tactics', () => {
  it('keeps the knight safe against every legal reply to the safety fork', () => {
    const exercise = ALL_LESSONS.flatMap(({ exercises }) => exercises)
      .find(({ id }) => id === 'tactics-fork-quiz-3')!;
    const afterFork = loadPosition(exercise.fen);
    afterFork.move(exercise.solutions[0], { strict: true });

    expect(afterFork.moves().sort()).toEqual(['Kd7', 'Kd8', 'Ke7', 'Kf8']);
    for (const reply of afterFork.moves()) {
      const line = loadPosition(afterFork.fen());
      line.move(reply, { strict: true });
      expect(line.move({ from: 'd6', to: 'b7' }).captured).toBe('p');
      expect(line.moves({ verbose: true }).some(({ to }) => to === 'b7')).toBe(false);
    }
  });

  it('checks every reply to the removal of the rook defender', () => {
    const lesson = ALL_LESSONS.find(({ id }) => id === 'tactics-tactical-motifs')!;
    const example = lesson.examples.find(({ id }) => id === 'tactics-motifs-ex-1')!;
    const afterRemoval = loadPosition(example.fen);
    afterRemoval.move(example.moves[0].san, { strict: true });

    expect(afterRemoval.moves().sort()).toEqual(['Ka7', 'Kb8']);
    for (const reply of afterRemoval.moves()) {
      const line = loadPosition(afterRemoval.fen());
      line.move(reply, { strict: true });
      expect(line.move({ from: 'd1', to: 'd8' }).captured).toBe('r');
      expect(line.moves({ verbose: true }).some(({ to }) => to === 'd8')).toBe(false);
    }

    const exercise = lesson.exercises.find(({ id }) => id === 'tactics-motifs-quiz-3')!;
    const quiz = loadPosition(exercise.fen);
    quiz.move(exercise.solutions[0], { strict: true });
    expect(quiz.moves()).toEqual(['Kb8']);
    quiz.move('Kb8', { strict: true });
    quiz.move('Qxd8#', { strict: true });
    expect(quiz.isCheckmate()).toBe(true);
  });

  it('ends the intermediate-move example in actual mate with the rook protected', () => {
    const example = ALL_LESSONS.flatMap(({ examples }) => examples)
      .find(({ id }) => id === 'tactics-advanced-ex-1')!;
    const { chess } = replayLine(example);
    expect(chess.history().at(-1)).toBe('Re8#');
    expect(chess.isAttacked('e8', 'w')).toBe(true);
    expect(chess.isCheckmate()).toBe(true);
  });
});
