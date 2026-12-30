import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

test('every active lesson renders theory first, a concise rule and the remaining learning blocks', async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try {
    const { programLessons } = await vite.ssrLoadModule('/src/data/programLessons.ts');
    const { LessonDetails } = await vite.ssrLoadModule('/src/components/lesson/LessonDetails.tsx');
    assert.equal(programLessons.length, 26);
    for (const lesson of programLessons) {
      const html = renderToStaticMarkup(createElement(LessonDetails, { lesson }));
      const ordered = ['<h4>Теория</h4>', '<h4>Правило простыми словами</h4>', '<h4>Примеры с переводом</h4>', '<h4>На что обратить внимание</h4>', '<h4>Попробуй самостоятельно</h4>'];
      const positions = ordered.map((heading) => html.indexOf(heading));
      assert.ok(positions.every((position, index) => position >= 0 && (index === 0 || positions[index - 1] < position)), lesson.title);
      assert.ok(!html.includes('Подробный конспект и таблицы'), lesson.title);
      assert.ok(lesson.explanation.length >= 70 && lesson.explanation.length <= 420, lesson.title);
      assert.ok(!html.slice(0, positions[1]).includes('Проверить ответ'), 'Practice belongs after theory');
      assert.ok(html.includes('Проверить ответ'), lesson.title);
    }
    const noun = programLessons.find(({ id }) => id === 6);
    assert.equal(noun.title, 'Множественное число и countable / uncountable');
    const blocks = noun.grammarSections.flatMap(({ blocks }) => blocks);
    const groupList = blocks.find(({ kind }) => kind === 'list');
    assert.equal(groupList.items.length, 14);
    assert.equal(blocks.filter(({ kind }) => kind === 'table').length, 3);
    const html = renderToStaticMarkup(createElement(LessonDetails, { lesson: noun }));
    assert.equal((html.match(/<table /g) || []).length, 3);
    assert.equal((html.match(/<li>/g) || []).length, 14);
    for (const example of ['There are many flowers', 'There is no water', 'two pieces of information', 'child → children', 'two coffees', 'How much water?']) assert.ok(html.includes(example), example);
    assert.equal(blocks.find(({ kind }) => kind === 'checks').items.length, 5);

    // Contents before/after legacy tables are carried over, rather than duplicated.
    const continuous = programLessons.find(({ title }) => title === 'Времена Continuous');
    const continuousHtml = renderToStaticMarkup(createElement(LessonDetails, { lesson: continuous }));
    assert.ok(continuousHtml.includes('Разбор на примерах'));
    assert.ok(continuousHtml.includes('I am drawing now.'));
    assert.equal((continuousHtml.match(/<table /g) || []).length, 1);

    const { Hero } = await vite.ssrLoadModule('/src/components/dashboard/Hero.tsx');
    const { StatsRow } = await vite.ssrLoadModule('/src/components/dashboard/StatsRow.tsx');
    const hero = renderToStaticMarkup(createElement(Hero, { onContinue() {} }));
    for (const term of ['Английский, который', 'работает', 'на тебя.', 'Продолжить обучение', 'Маленькие шаги', 'Слушай', 'и повторяй', '+30 XP', 'за урок', '01', 'START', 'твой уровень', 'ring-one', 'ring-two']) assert.ok(hero.includes(term), term);
    const stats = renderToStaticMarkup(createElement(StatsRow, { streak: 1, xp: 240, lessons: 4, total: 26 }));
    for (const term of ['дней подряд', 'опыта собрано', 'уроков пройдено', '240', '4/26']) assert.ok(stats.includes(term), term);
    console.log('Verified all 26 lesson block orders, countable/uncountable theory and preserved dashboard elements.');
  } finally {
    await vite.close();
  }
});
