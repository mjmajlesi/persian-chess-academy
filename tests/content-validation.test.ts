import { describe, expect, it } from 'vitest';
import { getActivityIds, PILLAR_RELEASE_ORDER, REQUIRED_TOPICS, UPGRADED_PILLARS } from '../src/data/curriculum';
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
        isNonEmptyString(typeof mistake === 'string' ? mistake : mistake.explanation)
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
    validateReleaseShape(ALL_LESSONS, UPGRADED_PILLARS);
    validateExpansionContent(ALL_LESSONS, UPGRADED_PILLARS, REQUIRED_TOPICS);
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
  const upgraded: readonly ['openings'] = ['openings'];
  const firstBranch = SAMPLE_OPENING.openingBranches![0];

  it('accepts a complete synthetic opening with three branches, two mistakes and distinct exercises', () => {
    validateLessons([SAMPLE_OPENING]);
    validateExpansionContent([SAMPLE_OPENING], upgraded, topics);
  });

  it.each([0, 1, 2, 3, 4])('accepts the exact distribution for release stage %i', (stage) => {
    const active = PILLAR_RELEASE_ORDER.slice(0, stage);
    const sample = PILLAR_RELEASE_ORDER.flatMap((pillarId) => LEVELS.flatMap(({ id: level }) =>
      Array.from({ length: active.includes(pillarId) ? 3 : 1 }, (_, index) => ({
        ...SAMPLE_OPENING, id: `${pillarId}-${level}-${index}`, pillarId, level
      }))
    ));
    validateReleaseShape(sample, active);
    expect(() => validateReleaseShape(sample.slice(1), active)).toThrow(/catalog size/);
  });

  it('rejects upgrading a pillar out of order', () => {
    expect(() => validateReleaseShape(ALL_LESSONS, ['tactics'])).toThrow(/release order/);
  });

  it('rejects too few branches and distinct branches at only one decision', () => {
    const [first, second, third] = SAMPLE_OPENING.openingBranches!;
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, openingBranches: [first, second] }], upgraded, topics))
      .toThrow(/too few opening branches/);
    const altered = { ...third, decisionPly: 1, moves: [{ san: 'd5' }, { san: 'exd5' }] };
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, openingBranches: [first, second, altered] }], upgraded, topics))
      .toThrow(/too few distinct decision positions/);
  });

  it('rejects duplicate deviations, an illegal branch continuation and an invalid branch exercise reference', () => {
    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, openingBranches: [...SAMPLE_OPENING.openingBranches!, { ...firstBranch, id: 'duplicate' }]
    }], upgraded, topics)).toThrow(/duplicate opening deviation/);

    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, openingBranches: [
        { ...firstBranch, moves: [{ san: 'c5' }, { san: 'Qh6' }] }, ...SAMPLE_OPENING.openingBranches!.slice(1)
      ]
    }], upgraded, topics)).toThrow(/branch-one.*ply 2.*SAN/);

    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, exercises: [
        { ...SAMPLE_OPENING.exercises[0], branchId: 'missing' }, ...SAMPLE_OPENING.exercises.slice(1)
      ]
    }], upgraded, topics)).toThrow(/unknown opening branch/);
  });

  it('rejects overlaps at intermediate branch positions even if the clocks differ', () => {
    const shared = 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 99 40';
    const lesson = { ...SAMPLE_OPENING, exercises: [
      { ...SAMPLE_OPENING.exercises[0], fen: shared }, ...SAMPLE_OPENING.exercises.slice(1)
    ] };
    expect(() => validateExpansionContent([lesson], upgraded, topics)).toThrow(/overlaps an example or branch snapshot/);
  });

  it('does not extend an existing legacy exception to a newly added snapshot', () => {
    const position = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
    const oldExample = {
      ...SAMPLE_OPENING.examples[0],
      id: 'openings-italian-ex-1',
      moves: [{ san: 'e4' }, { san: 'e5' }, { san: 'Nf3' }, { san: 'Nc6' }, { san: 'Bc4' }]
    };
    const italian = makeValidLesson({
      id: PUBLISHED_LESSONS[1].id,
      examples: [oldExample],
      exercises: [{ ...makeValidLesson().exercises[0], id: PUBLISHED_LESSONS[1].exerciseId, fen: position, solutions: ['Bc4'] }]
    });
    expect(() => validateExpansionContent([italian], [], {})).not.toThrow();
    const updated = {
      ...italian,
      examples: [oldExample, { ...oldExample, id: 'new-copy' }]
    };
    expect(() => validateExpansionContent([updated], [], {}))
      .toThrow(/openings-italian-quiz-1: exercise overlaps an example or branch snapshot/);
  });

  it('rejects legacy text or conceptual mistakes without a reason in an upgraded lesson', () => {
    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING, commonMistakes: [...SAMPLE_OPENING.commonMistakes, 'متن قدیمی']
    }], upgraded, topics)).toThrow(/legacy mistake/);
    expect(() => validateExpansionContent([{
      ...SAMPLE_OPENING,
      commonMistakes: [...SAMPLE_OPENING.commonMistakes, {
        kind: 'conceptual', id: 'missing-reason', title: 'نمونه', explanation: 'متن', withoutBoardReason: ' '
      }]
    }], upgraded, topics)).toThrow(/withoutBoardReason/);
  });

  it('rejects uncovered, unknown or ambiguous subtopic evidence', () => {
    const coverage = SAMPLE_OPENING.coverage!;
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: coverage.slice(0, 1) }], upgraded, topics))
      .toThrow(/uncovered topic/);
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: [
      ...coverage, { ...coverage[0], topicId: 'unknown' }
    ] }], upgraded, topics)).toThrow(/unknown topic/);
    expect(() => validateExpansionContent([{ ...SAMPLE_OPENING, coverage: [
      coverage[0], { ...coverage[0], topicId: coverage[1].topicId }
    ] }], upgraded, topics)).toThrow(/distinct evidence/);
  });

  it('shows five skills at every level and resolves links only to existing activity IDs', () => {
    expect(PRACTICAL_SKILLS).toHaveLength(5);
    for (const skill of PRACTICAL_SKILLS) {
      expect(Object.keys(skill.levels).sort()).toEqual(LEVELS.map(({ id }) => id).sort());
    }
    expect(getActivityIds(SAMPLE_OPENING)).toContain('practice-anchor');
    expect(getPracticalActivityPath({ lessonId: SAMPLE_OPENING.id, activityId: 'practice-anchor' }, SAMPLE_OPENING))
      .toBe('/lesson/curriculum-sample?activity=practice-anchor');
    expect(getPracticalActivityPath({ lessonId: SAMPLE_OPENING.id, activityId: 'unknown' }, SAMPLE_OPENING)).toBeNull();
    expect(getPracticalActivityPath({ lessonId: 'unpublished', activityId: 'practice-anchor' })).toBeNull();
  });
});
