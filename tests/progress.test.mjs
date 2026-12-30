import test from 'node:test';
import assert from 'node:assert/strict';
import { activeStreak, emptyProgress, finishLesson, parseProgress, progressKey } from '../src/lib/progress.ts';

const day = (dayOfMonth) => new Date(2026, 11, dayOfMonth, 12);

test('new and malformed profiles start empty, values validated', () => {
  for (const input of [null, '{', 'null', 'true']) assert.deepEqual(parseProgress(input), emptyProgress());
  assert.deepEqual(parseProgress('{"xp":-4,"streak":"99","completedLessons":[1,1,2,"3",0,-1]}'), {
    xp: 60, streak: 0, completedLessons: [1, 2], lastActivityDay: null,
  });
});

test('legacy progress retains earned XP/completions, not undated streak', () => {
  assert.deepEqual(parseProgress('{"xp":150,"streak":3,"completedLessons":[1]}'), {
    xp: 150, streak: 0, completedLessons: [1], lastActivityDay: null,
  });
});

test('completion earns XP once, consecutive days accumulate, gaps reset', () => {
  const first = finishLesson(emptyProgress(), 1, day(20));
  assert.equal(first.xp, 30);
  assert.equal(first.streak, 1);
  assert.equal(finishLesson(first, 1, day(20)), first);
  assert.equal(finishLesson(first, -1, day(20)), first);
  const sameDay = finishLesson(first, 2, day(20));
  assert.equal(sameDay.streak, 1);
  const nextDay = finishLesson(sameDay, 3, day(21));
  assert.equal(nextDay.streak, 2);
  assert.equal(activeStreak(nextDay, day(22)), 2);
  assert.equal(activeStreak(nextDay, day(23)), 0);
  assert.equal(finishLesson(nextDay, 4, day(23)).streak, 1);
});

test('guest and normalized email profile keys are distinct', () => {
  assert.equal(progressKey(''), 'artami-progress:guest');
  assert.equal(progressKey(' A@EXAMPLE.COM '), 'artami-progress:a@example.com');
  assert.notEqual(progressKey('a@example.com'), progressKey('b@example.com'));
});
