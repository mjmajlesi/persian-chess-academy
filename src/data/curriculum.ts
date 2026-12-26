import type { Lesson, PillarId } from '../types/chess-content';

export const PILLAR_RELEASE_ORDER = ['openings', 'tactics', 'strategy', 'endgames'] as const;
export const UPGRADED_PILLARS: readonly PillarId[] = [];

export interface CurriculumTopic {
  id: string;
  title: string;
}

// Each approved pillar adds its fixed topic inventory, independently of lesson activity tags.
export const REQUIRED_TOPICS: Readonly<Record<string, readonly CurriculumTopic[]>> = {};

export function getActivityIds(lesson: Lesson): string[] {
  const mistakes = lesson.commonMistakes.flatMap((mistake) => typeof mistake === 'string' ? [] : [mistake.id]);
  return [
    ...lesson.examples.map(({ id }) => id),
    ...(lesson.openingBranches ?? []).map(({ id }) => id),
    ...lesson.exercises.map(({ id }) => id),
    ...mistakes,
    ...(lesson.activities ?? []).map(({ id }) => id)
  ];
}
