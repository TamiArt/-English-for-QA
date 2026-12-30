import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

test('lesson 13, audio narration, player sequencing and speech ownership', async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try {
    const { programLessons } = await vite.ssrLoadModule('/src/data/programLessons.ts');
    const { buildNarration } = await vite.ssrLoadModule('/src/lib/audio/narration.ts');
    const { AudioReader } = await vite.ssrLoadModule('/src/lib/audio/reader.ts');
    const { claimSpeech, releaseSpeech, ownsSpeech } = await vite.ssrLoadModule('/src/lib/speechOwner.ts');
    const { LessonDetails } = await vite.ssrLoadModule('/src/components/lesson/LessonDetails.tsx');
    const { AudioTextbook } = await vite.ssrLoadModule('/src/components/lesson/AudioTextbook.tsx');
    const { LessonProgramPanel } = await vite.ssrLoadModule('/src/components/lesson/LessonProgramPanel.tsx');

    const lesson = programLessons.find(({ id }) => id === 13);
    assert.equal(lesson.title, 'Части речи');
    assert.ok(!lesson.programContent, 'Structured content replaces duplicate preformatted text');
    const tables = lesson.grammarSections.flatMap(({ blocks }) => blocks.filter(({ kind }) => kind === 'table').map(({ table }) => table));
    assert.deepEqual(tables.map(({ rows }) => rows.length), [9, 10]);
    const html = renderToStaticMarkup(createElement(LessonDetails, { lesson }));
    for (const name of ['Noun', 'Pronoun', 'Verb', 'Adjective', 'Adverb', 'Preposition', 'Conjunction', 'Determiner', 'Interjection']) assert.ok(html.includes(name));
    assert.equal((html.match(/<table /g) || []).length, 2);
    assert.ok(html.includes('A careful tester checks the app quickly in the office.'));
    assert.ok(html.includes('Проверить ответ'));
    assert.ok(renderToStaticMarkup(createElement(LessonProgramPanel, { onAudio() {} })).includes('Слушать программу'));

    const rules = buildNarration(programLessons, 'rules');
    const full = buildNarration(programLessons, 'theory');
    assert.deepEqual([...new Set(rules.map(({ lessonId }) => lessonId))], programLessons.map(({ id }) => id));
    assert.deepEqual([...new Set(full.map(({ lessonId }) => lessonId))], programLessons.map(({ id }) => id));
    assert.ok(full.length > rules.length);
    assert.ok(full.some(({ lessonId, text }) => lessonId === 13 && text.includes('Interjection')));
    assert.ok(full.some(({ lessonId, lang, text }) => lessonId === 13 && lang === 'en-GB' && text.includes('careful tester')));
    assert.ok(rules.some(({ lang }) => lang === 'ru-RU') && rules.some(({ lang }) => lang === 'en-GB'));
    assert.ok(full.every(({ text }) => text.trim() && text.length <= 180 && !/\[[^\]]*\]/.test(text)));
    const player = renderToStaticMarkup(createElement(AudioTextbook, { onClose() {} }));
    for (const term of ['Аудиоучебник', 'Вся программа', 'Полная теория и таблицы', 'Следующий урок', 'Не гасить экран']) assert.ok(player.includes(term));

    const calls = [];
    let current, state;
    const driver = {
      speak(chunk, rate, end, error, interrupt) { current = { chunk, rate, end, error, interrupt }; calls.push(current); },
      cancel() {},
    };
    const reader = new AudioReader(driver, (next) => { state = next; });
    const queue = [rules[0], rules[1], rules.find(({ lessonId }) => lessonId === 2)];
    reader.load(queue);
    reader.play();
    assert.equal(state.status, 'playing');
    const stale = current.end;
    current.end();
    assert.equal(state.index, 1);
    stale();
    assert.equal(state.index, 1, 'Old events cannot skip a chunk');
    const interrupted = current.end;
    reader.pause();
    assert.equal(state.status, 'paused');
    interrupted();
    assert.equal(state.index, 1);
    reader.play();
    assert.equal(state.index, 1, 'Resume repeats the interrupted chunk');
    reader.moveLesson(1);
    assert.equal(current.chunk.lessonId, 2);
    reader.setRate(1.2);
    assert.equal(current.rate, 1.2);
    current.interrupt();
    assert.equal(state.status, 'paused');
    reader.play();
    current.error('No voice');
    assert.equal(state.status, 'error');
    reader.play();
    current.end();
    assert.equal(state.status, 'finished');
    reader.play();
    assert.equal(state.index, 0);
    reader.stop();
    assert.equal(state.status, 'idle');
    reader.dispose();

    let interrupts = 0;
    const first = claimSpeech(() => { interrupts++; });
    const next = claimSpeech(() => { interrupts++; });
    assert.equal(interrupts, 1);
    releaseSpeech(first);
    assert.ok(ownsSpeech(next), 'Unmount of inactive speaker cannot cancel active one');
    releaseSpeech(next);
    assert.ok(!ownsSpeech(next));
    console.log(`Validated 26 audio lessons (${rules.length} rule chunks / ${full.length} theory chunks), lesson 13 and player state transitions`);
  } finally {
    await vite.close();
  }
});
