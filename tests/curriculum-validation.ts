import { expect } from 'vitest';
import { getActivityIds, PILLAR_RELEASE_ORDER, type CurriculumTopic } from '../src/data/curriculum';
import { LEVELS } from '../src/data/levels';
import { positionKey, replayLine, replayMistake, resolveOpeningBranch, type ReplayStep } from '../src/lib/replay-line';
import type { Lesson, OpeningOverview, TopicEvidence } from '../src/types/chess-content';

const openingFields: readonly (keyof OpeningOverview)[] = [
  'idea', 'pawnStructure', 'whitePlan', 'blackPlan', 'keySquares', 'keyFiles', 'outOfBook'
];

interface LessonLines {
  lesson: Lesson;
  examples: Map<string, ReplayStep[]>;
}

export function validateReleaseShape(lessons: readonly Lesson[]) {
  expect(lessons, 'catalog size').toHaveLength(36);
  for (const pillar of PILLAR_RELEASE_ORDER) {
    for (const level of LEVELS) {
      expect(lessons.filter((lesson) => lesson.pillarId === pillar && lesson.level === level.id),
        `${pillar}/${level.id} count`).toHaveLength(3);
    }
  }
}

function assertText(text: string | undefined, label: string) {
  expect(Boolean(text?.trim()), `${label}: missing text`).toBe(true);
}

function collectLines(lesson: Lesson): LessonLines {
  const examples = new Map(lesson.examples.map((example) => [example.id, replayLine(example).steps]));
  const branches = lesson.openingBranches ?? [];
  const main = lesson.examples[0];
  const decisions = new Set<string>();
  const deviations = new Set<string>();
  const outcomes = new Set<string>();

  const ids = getActivityIds(lesson);
  expect(new Set(ids).size, `${lesson.id}: duplicate activity id`).toBe(ids.length);

  if (lesson.pillarId === 'openings') {
    expect(branches.length, `${lesson.id}: too few opening branches`).toBeGreaterThanOrEqual(3);
    for (const field of openingFields) assertText(lesson.openingOverview?.[field], `${lesson.id}/${field}`);
  }
  for (const branch of branches) {
    const mainSteps = examples.get(main?.id);
    if (!main || !mainSteps) throw new Error(`${lesson.id}/${branch.id}: missing main line`);
    const label = `${lesson.id}/${branch.id}`;
    assertText(branch.title, `${label}/title`);
    assertText(branch.rationale, `${label}/rationale`);
    assertText(branch.nextPlan, `${label}/nextPlan`);
    const line = resolveOpeningBranch(main, mainSteps, branch);
    const { steps } = replayLine(line);
    const decision = positionKey(line.fen);
    const deviation = `${decision}/${steps[1].san}`;
    const outcome = `${decision}/${positionKey(steps.at(-1)!.fen)}`;
    expect(deviations.has(deviation), `${label}: duplicate opening deviation`).toBe(false);
    expect(outcomes.has(outcome), `${label}: equivalent opening outcome at the same decision`).toBe(false);
    decisions.add(decision);
    deviations.add(deviation);
    outcomes.add(outcome);
    examples.set(branch.id, steps);
  }
  const branchIds = new Set(branches.map(({ id }) => id));
  for (const exercise of lesson.exercises) {
    if (exercise.branchId !== undefined) {
      expect(branchIds.has(exercise.branchId), `${lesson.id}/${exercise.id}: unknown opening branch`).toBe(true);
    }
  }
  if (lesson.pillarId === 'openings') {
    expect(decisions.size, `${lesson.id}: too few distinct decision positions`).toBeGreaterThanOrEqual(2);
    expect(lesson.exercises.some(({ branchId }) => branchId !== undefined), `${lesson.id}: no branch exercise`).toBe(true);
  }
  return { lesson, examples };
}

function validateMistakes(lesson: Lesson, allMistakeLines: Set<string>) {
  let positionalCount = 0;
  for (const mistake of lesson.commonMistakes) {
    const label = `${lesson.id}/${mistake.id}`;
    assertText(mistake.id, `${label}/id`);
    assertText(mistake.title, `${label}/title`);
    assertText(mistake.explanation, `${label}/explanation`);
    if (mistake.kind === 'conceptual') {
      assertText(mistake.withoutBoardReason, `${label}/withoutBoardReason`);
      expect(mistake, `${label}: conceptual mistake has board data`).not.toHaveProperty('fen');
      expect(mistake, `${label}: conceptual mistake has board data`).not.toHaveProperty('moves');
      expect(mistake, `${label}: conceptual mistake has board data`).not.toHaveProperty('orientation');
      expect(mistake, `${label}: conceptual mistake has a mistake ply`).not.toHaveProperty('mistakePly');
      expect(mistake, `${label}: conceptual mistake has an immediate result`).not.toHaveProperty('immediateResult');
      continue;
    }
    expect(['white', 'black'], `${label}: invalid orientation`).toContain(mistake.orientation);
    expect(mistake, `${label}: positional mistake cannot have a no-board reason`).not.toHaveProperty('withoutBoardReason');
    const { steps } = replayMistake(mistake);
    const key = positionKey(steps[0].fen) + steps.slice(1).map(({ san }) => `/${san}`).join('');
    expect(allMistakeLines.has(key), `${label}: duplicate mistake line`).toBe(false);
    allMistakeLines.add(key);
    positionalCount++;
  }
  expect(positionalCount, `${lesson.id}: too few positional mistakes`).toBeGreaterThanOrEqual(
    lesson.pillarId === 'openings' ? 2 : 1
  );
}

function validateCoverage({ lesson, examples }: LessonLines, topics: readonly CurriculumTopic[]) {
  const declared = new Set(topics.map(({ id }) => id));
  const exerciseIds = new Set(lesson.exercises.map(({ id }) => id));
  const covered = new Set<string>();
  const usedWitnesses = new Map<string, TopicEvidence[]>();
  for (const evidence of lesson.coverage ?? []) {
    const { topicId, activityId, ply } = evidence;
    const label = `${lesson.id}/${topicId}`;
    const line = examples.get(activityId);
    expect(declared.has(topicId), `${label}: unknown topic`).toBe(true);
    expect(Boolean(line) || exerciseIds.has(activityId), `${label}: evidence must be a local example, branch or exercise`).toBe(true);
    if (ply !== undefined) {
      expect(Boolean(line && Number.isInteger(ply) && ply >= 0 && ply < line.length),
        `${label}: invalid evidence ply`).toBe(true);
    }
    const witnesses = usedWitnesses.get(activityId) ?? [];
    for (const previous of witnesses) {
      if (previous.topicId !== topicId) {
        expect(ply !== undefined && previous.ply !== undefined && previous.ply !== ply,
          `${label}: shared activity needs distinct evidence`).toBe(true);
      }
    }
    witnesses.push(evidence);
    usedWitnesses.set(activityId, witnesses);
    covered.add(topicId);
  }
  expect(covered, `${lesson.id}: uncovered topic`).toEqual(declared);
}

export function validateExpansionContent(
  lessons: readonly Lesson[],
  topics: Readonly<Record<string, readonly CurriculumTopic[]>>
) {
  const lines = lessons.map(collectLines);
  const snapshots = new Map<string, string[]>();
  const allMistakeLines = new Set<string>();
  for (const { lesson, examples } of lines) {
    for (const [id, steps] of examples) {
      for (const [ply, step] of steps.entries()) {
        const key = positionKey(step.fen);
        const snapshot = `${lesson.id}/${id}@${ply}`;
        const list = snapshots.get(key) ?? [];
        list.push(snapshot);
        snapshots.set(key, list);
      }
    }
  }

  for (const entry of lines) {
    const { lesson, examples } = entry;
    validateMistakes(lesson, allMistakeLines);
    // FR-015 lets an opening branch serve as the second interactive example.
    expect(examples.size, `${lesson.id}: too few interactive examples`).toBeGreaterThanOrEqual(2);
    expect(lesson.exercises.length, `${lesson.id}: too few exercises`).toBeGreaterThanOrEqual(3);
    expect(topics[lesson.id]?.length ?? 0, `${lesson.id}: independent topic inventory missing`).toBeGreaterThan(0);
    validateCoverage(entry, topics[lesson.id] ?? []);

    const exercisePositions = new Set<string>();
    for (const exercise of lesson.exercises) {
      const position = positionKey(exercise.fen);
      expect(exercisePositions.has(position), `${lesson.id}/${exercise.id}: duplicate exercise position`).toBe(false);
      exercisePositions.add(position);
      expect(snapshots.get(position) ?? [], `${lesson.id}/${exercise.id}: exercise overlaps an example or branch snapshot`).toEqual([]);
    }
  }

  const lessonIds = new Set(lessons.map(({ id }) => id));
  for (const id of Object.keys(topics)) {
    expect(lessonIds.has(id), `${id}: coverage inventory has no lesson`).toBe(true);
  }
}
