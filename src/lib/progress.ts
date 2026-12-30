import type { ProgressState } from '../types';

export const LESSON_XP = 30;

export function progressKey(email: string) {
  return `artami-progress:${email.trim().toLowerCase() || 'guest'}`;
}

export function emptyProgress(): ProgressState {
  return { xp: 0, streak: 0, completedLessons: [], lastActivityDay: null };
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function localDay(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function previousDay(date: Date): string {
  const previous = new Date(date);
  previous.setDate(previous.getDate() - 1);
  return localDay(previous);
}

function validDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Keep existing completions and XP; legacy streaks had no dated activity.
export function parseProgress(raw: string | null): ProgressState {
  if (raw === null) return emptyProgress();
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object') return emptyProgress();
    const completedLessons: number[] = Array.isArray(value.completedLessons)
      ? [...new Set<number>(value.completedLessons.filter((id: unknown) => isCount(id) && id > 0))]
      : [];
    const lastActivityDay = validDay(value.lastActivityDay) ? value.lastActivityDay : null;
    return {
      xp: isCount(value.xp) ? value.xp : completedLessons.length * LESSON_XP,
      completedLessons,
      lastActivityDay,
      streak: lastActivityDay && isCount(value.streak) ? value.streak : 0,
    };
  } catch {
    return emptyProgress();
  }
}

export function activeStreak(progress: ProgressState, date = new Date()): number {
  return progress.lastActivityDay === localDay(date) || progress.lastActivityDay === previousDay(date)
    ? progress.streak
    : 0;
}

export function finishLesson(progress: ProgressState, lessonId: number, date = new Date()): ProgressState {
  if (!isCount(lessonId) || lessonId === 0 || progress.completedLessons.includes(lessonId)) return progress;
  const today = localDay(date);
  const streak = progress.lastActivityDay === today
    ? Math.max(1, progress.streak)
    : activeStreak(progress, date) + 1;
  return {
    xp: progress.xp + LESSON_XP,
    streak,
    lastActivityDay: today,
    completedLessons: [...progress.completedLessons, lessonId],
  };
}
