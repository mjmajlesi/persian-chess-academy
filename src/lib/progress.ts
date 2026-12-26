import type { Lesson, UserProgress } from '../types/chess-content';

export const PROGRESS_STORAGE_KEY = 'persian-chess-academy:progress:v1';

export interface ProgressStore {
  load(): UserProgress;
  markLessonVisited(lessonId: string): UserProgress;
  markLessonCompleted(lessonId: string): UserProgress;
  markExerciseSolved(lesson: Lesson, exerciseId: string): UserProgress;
  reset(): UserProgress;
}

let lastKnownValue: string | null = null;
let useMemory = false;

function emptyProgress(): UserProgress {
  return { version: 1, completedLessons: [], solvedExercises: [], lastLessonId: null };
}

function readStorage(): string | null {
  if (!useMemory) {
    try {
      lastKnownValue = localStorage.getItem(PROGRESS_STORAGE_KEY);
    } catch {
      useMemory = true;
    }
  }
  return lastKnownValue;
}

function writeStorage(value: string | null) {
  lastKnownValue = value;
  if (!useMemory) {
    try {
      if (value === null) {
        localStorage.removeItem(PROGRESS_STORAGE_KEY);
      } else {
        localStorage.setItem(PROGRESS_STORAGE_KEY, value);
      }
    } catch {
      useMemory = true;
    }
  }
}

function validId(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function readIds(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter(validId))] : [];
}

function load(): UserProgress {
  const raw = readStorage();
  if (raw === null) return emptyProgress();

  try {
    const stored: Partial<UserProgress> | null = JSON.parse(raw);
    if (stored?.version === 1) {
      return {
        version: 1,
        completedLessons: readIds(stored.completedLessons),
        solvedExercises: readIds(stored.solvedExercises),
        lastLessonId: validId(stored.lastLessonId) ? stored.lastLessonId : null
      };
    }
  } catch {
    // A later successful update replaces corrupt data.
  }
  return emptyProgress();
}

function save(progress: UserProgress): UserProgress {
  writeStorage(JSON.stringify(progress));
  return progress;
}

export const progressStore: ProgressStore = {
  load,
  markLessonVisited(lessonId) {
    const progress = load();
    if (progress.lastLessonId === lessonId) return progress;
    return save({ ...progress, lastLessonId: lessonId });
  },
  markLessonCompleted(lessonId) {
    const progress = load();
    if (progress.completedLessons.includes(lessonId)) return progress;
    return save({ ...progress, completedLessons: [...progress.completedLessons, lessonId] });
  },
  markExerciseSolved(lesson, exerciseId) {
    const progress = load();
    if (!lesson.exercises.some((exercise) => exercise.id === exerciseId)) return progress;
    if (!progress.solvedExercises.includes(exerciseId)) {
      progress.solvedExercises.push(exerciseId);
    }
    if (
      !progress.completedLessons.includes(lesson.id) &&
      lesson.exercises.every((exercise) => progress.solvedExercises.includes(exercise.id))
    ) {
      progress.completedLessons.push(lesson.id);
    }
    return save(progress);
  },
  reset() {
    writeStorage(null);
    return emptyProgress();
  }
};

export function getCompletionPercent(lessons: Lesson[], completedLessons: string[]): number {
  if (lessons.length === 0) return 0;
  const completed = lessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
  return Math.round(completed / lessons.length * 100);
}
