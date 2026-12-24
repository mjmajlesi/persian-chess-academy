import type { LevelId, Lesson, PillarId } from '../../types/chess-content';
import { ENDGAMES_LESSONS } from './endgames';
import { OPENINGS_LESSONS } from './openings';
import { STRATEGY_LESSONS } from './strategy';
import { TACTICS_LESSONS } from './tactics';

export const ALL_LESSONS: Lesson[] = [
  ...OPENINGS_LESSONS,
  ...TACTICS_LESSONS,
  ...STRATEGY_LESSONS,
  ...ENDGAMES_LESSONS
];

export function getLessonsByPillar(pillarId: PillarId, level?: LevelId): Lesson[] {
  return ALL_LESSONS
    .filter((lesson) => lesson.pillarId === pillarId && (level ? lesson.level === level : true))
    .sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === lessonId);
}

export function getAdjacentLessons(lessonId: string): { prev: Lesson | null; next: Lesson | null } {
  const current = getLessonById(lessonId);
  if (!current) {
    return { prev: null, next: null };
  }

  const ordered = getLessonsByPillar(current.pillarId);
  const index = ordered.findIndex((lesson) => lesson.id === lessonId);
  return {
    prev: index > 0 ? ordered[index - 1] : null,
    next: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null
  };
}

export function getPrerequisiteLessons(lesson: Lesson): Lesson[] {
  return lesson.prerequisites
    .map((id) => getLessonById(id))
    .filter((item): item is Lesson => Boolean(item));
}
