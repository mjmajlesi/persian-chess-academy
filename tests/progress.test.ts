import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PUBLISHED_PROGRESS, PUBLISHED_PROGRESS_LESSON } from './fixtures/published-lessons';

const KEY = 'persian-chess-academy:progress:v1';
const EMPTY = { version: 1, completedLessons: [], solvedExercises: [], lastLessonId: null };
const lesson = PUBLISHED_PROGRESS_LESSON;
const exercise = lesson.exercises[0];

function installStorage() {
  const entries = new Map<string, string>();
  const storage = {
    getItem: vi.fn((key: string) => entries.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => { entries.set(key, value); }),
    removeItem: vi.fn((key: string) => { entries.delete(key); })
  };
  vi.stubGlobal('localStorage', storage);
  return storage;
}

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('progressStore', () => {
  it('keeps published completion and last visit without crediting a newly added exercise', async () => {
    const storage = installStorage();
    storage.setItem(KEY, JSON.stringify(PUBLISHED_PROGRESS));
    const { progressStore } = await import('../src/lib/progress');
    const second = { ...exercise, id: 'new-exercise' };
    const expandedLesson = { ...lesson, exercises: [exercise, second] };

    expect(progressStore.load()).toEqual(PUBLISHED_PROGRESS);
    expect(progressStore.markExerciseSolved(expandedLesson, exercise.id)).toEqual(PUBLISHED_PROGRESS);
    expect(progressStore.load().solvedExercises).not.toContain(second.id);
  });

  it('persists visits and manual completion, survives a new module instance, and resets only its own key', async () => {
    const storage = installStorage();
    storage.setItem('unrelated', 'keep');
    let { progressStore } = await import('../src/lib/progress');
    expect(progressStore.load()).toEqual(EMPTY);
    progressStore.markLessonVisited(lesson.id);
    progressStore.markLessonCompleted(lesson.id);
    progressStore.markLessonCompleted(lesson.id);
    vi.resetModules();
    ({ progressStore } = await import('../src/lib/progress'));
    expect(progressStore.load()).toEqual({ ...EMPTY, lastLessonId: lesson.id, completedLessons: [lesson.id] });
    expect(progressStore.reset()).toEqual(EMPTY);
    expect(storage.getItem(KEY)).toBeNull();
    expect(storage.getItem('unrelated')).toBe('keep');
  });

  it('completes a lesson only once all its exercises are solved', async () => {
    installStorage();
    const second = { ...exercise, id: 'second-exercise' };
    const multi = { ...lesson, exercises: [exercise, second] };
    const { progressStore } = await import('../src/lib/progress');
    expect(progressStore.markExerciseSolved(multi, 'unknown')).toEqual(EMPTY);
    expect(progressStore.markExerciseSolved(multi, exercise.id)).toEqual({ ...EMPTY, solvedExercises: [exercise.id] });
    const completed = {
      ...EMPTY,
      solvedExercises: [exercise.id, second.id],
      completedLessons: [lesson.id]
    };
    expect(progressStore.markExerciseSolved(multi, second.id)).toEqual(completed);
    expect(progressStore.markExerciseSolved(multi, second.id)).toEqual(completed);
  });

  it('recovers from corrupt JSON and sanitizes records with the supported version', async () => {
    const storage = installStorage();
    const { progressStore } = await import('../src/lib/progress');
    storage.setItem(KEY, '{broken JSON');
    expect(progressStore.load()).toEqual(EMPTY);
    progressStore.markLessonVisited(lesson.id);
    expect(JSON.parse(storage.getItem(KEY)!)).toEqual({ ...EMPTY, lastLessonId: lesson.id });
    storage.setItem(KEY, JSON.stringify({
      version: 1,
      completedLessons: [lesson.id, null, '', lesson.id],
      solvedExercises: 'not an array',
      lastLessonId: 7
    }));
    expect(progressStore.load()).toEqual({ ...EMPTY, completedLessons: [lesson.id] });
    storage.setItem(KEY, '{"version":0}');
    expect(progressStore.load()).toEqual(EMPTY);
  });

  it('falls back to memory if access to localStorage is blocked', async () => {
    vi.stubGlobal('localStorage', undefined);
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('Storage access blocked', 'SecurityError');
      }
    });
    const { progressStore } = await import('../src/lib/progress');
    expect(progressStore.load()).toEqual(EMPTY);
    expect(progressStore.markLessonVisited(lesson.id).lastLessonId).toBe(lesson.id);
    expect(progressStore.markExerciseSolved(lesson, exercise.id).completedLessons).toEqual([lesson.id]);
    expect(progressStore.load().solvedExercises).toEqual([exercise.id]);
    expect(progressStore.reset()).toEqual(EMPTY);
    expect(progressStore.load()).toEqual(EMPTY);
  });

  it('does not reload stale disk data after a failed write or reset', async () => {
    const storage = installStorage();
    const { progressStore } = await import('../src/lib/progress');
    storage.setItem(KEY, JSON.stringify({ ...EMPTY, lastLessonId: lesson.id }));
    storage.setItem.mockImplementation(() => { throw new Error('Storage write blocked'); });
    progressStore.markLessonCompleted(lesson.id);
    expect(progressStore.load()).toEqual({ ...EMPTY, lastLessonId: lesson.id, completedLessons: [lesson.id] });
    expect(progressStore.reset()).toEqual(EMPTY);
    expect(progressStore.load()).toEqual(EMPTY);
  });

  it('keeps progress reset in memory if removing a persisted entry is blocked', async () => {
    const storage = installStorage();
    const { progressStore } = await import('../src/lib/progress');
    progressStore.markLessonVisited(lesson.id);
    storage.removeItem.mockImplementation(() => { throw new Error('Storage removal blocked'); });
    expect(progressStore.reset()).toEqual(EMPTY);
    expect(progressStore.load()).toEqual(EMPTY);
  });
});
