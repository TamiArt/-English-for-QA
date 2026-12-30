import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const tables = (lesson) => lesson.grammarSections.flatMap(({ blocks }) => blocks.filter(({ kind }) => kind === 'table').map(({ table }) => table));
const checks = (lesson) => lesson.grammarSections.flatMap(({ blocks }) => blocks.filter(({ kind }) => kind === 'checks').flatMap(({ items }) => items));

test('visual grammar lessons retain IDs, complete tables, original image and working shared renderer', async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try {
    const { programLessons } = await vite.ssrLoadModule('/src/data/programLessons.ts');
    const { LessonDetails } = await vite.ssrLoadModule('/src/components/lesson/LessonDetails.tsx');
    const pronouns = programLessons.find(({ id }) => id === 4);
    const grammar = programLessons.find(({ id }) => id === 9);
    assert.equal(pronouns.title, 'Местоимения');
    assert.equal(grammar.title, 'Предлоги, сравнение и частые неправильные глаголы');
    assert.equal(pronouns.grammarSections.length, 2);
    assert.equal(grammar.grammarSections.length, 5);
    const [personal, allForms] = tables(pronouns);
    assert.deepEqual([personal.columns.length, personal.rows.length], [3, 8]);
    assert.deepEqual([allForms.columns.length, allForms.rows.length], [5, 8]);
    assert.deepEqual(allForms.rows.map(({ cells }) => cells[4].term), [
      'myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'yourselves', 'themselves',
    ]);
    assert.equal(allForms.rows[4].cells[3].term, '—', 'Standalone its should not be taught as a normal possessive pronoun');
    assert.equal(tables(grammar).length, 8);
    const irregular = tables(grammar).find(({ title }) => title.includes('30 частых'));
    assert.equal(irregular.rows.length, 30);
    assert.deepEqual(irregular.rows.find(({ cells }) => cells[0] === 'write').cells, ['write', 'wrote', 'written', 'писать']);
    assert.equal(new Set(irregular.rows.map(({ cells }) => cells[0])).size, 30);
    for (const table of [...tables(pronouns), ...tables(grammar)]) {
      assert.ok(table.columns.length >= 2 && table.rows.length > 0);
      for (const { cells } of table.rows) {
        assert.equal(cells.length, table.columns.length, table.title);
        assert.ok(cells.every((cell) => typeof cell === 'string' ? cell.trim() : cell.term.trim()), table.title);
      }
    }
    assert.ok(checks(pronouns).length >= 5);
    assert.ok(checks(grammar).length >= 14);
    for (const check of [...checks(pronouns), ...checks(grammar)]) assert.ok(check.question && check.answer);

    const image = grammar.grammarSections.flatMap(({ blocks }) => blocks).find(({ kind }) => kind === 'image');
    assert.ok(image.src.includes('prepositions-reference.webp'));
    const bytes = await readFile(new URL('../src/assets/lessons/prepositions-reference.webp', import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), '0f9face85dd46e96989b1acca3ea78637393890cf87f488db64399406b33351a');
    const pronounMarkup = renderToStaticMarkup(createElement(LessonDetails, { lesson: pronouns }));
    const grammarMarkup = renderToStaticMarkup(createElement(LessonDetails, { lesson: grammar }));
    assert.equal((pronounMarkup.match(/<table /g) || []).length, 2);
    assert.equal((grammarMarkup.match(/<table /g) || []).length, 8);
    assert.ok(pronounMarkup.includes('yourselves'));
    assert.ok(grammarMarkup.includes('<img '));
    assert.ok(grammarMarkup.includes('target="_blank"'));
    assert.ok(grammarMarkup.includes('Проверить ответ'));
    console.log('Validated 2 pronoun tables, 8 grammar tables, 30 verbs, all practice checks and the original WebP.');
  } finally {
    await vite.close();
  }
});
