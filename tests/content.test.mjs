import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('real course and dictionary load without missing explanations or duplicate IDs', async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try {
    const { programLessons } = await vite.ssrLoadModule('/src/data/programLessons.ts');
    assert.equal(programLessons.length, 26);
    assert.deepEqual(programLessons.map((lesson) => lesson.id), Array.from({ length: 26 }, (_, i) => i + 1));
    for (const lesson of programLessons) {
      for (const key of ['title', 'caption', 'explanation', 'formula', 'practice', 'tip']) {
        assert.ok(lesson[key]?.trim(), `Missing ${key} in lesson ${lesson.id}`);
      }
      assert.ok(lesson.examples.length > 0, `Missing examples in lesson ${lesson.id}`);
      assert.ok(lesson.examples.every((example) => example.en && example.ru));
      assert.ok(lesson.check?.question && lesson.check.answer, `Missing self-check in lesson ${lesson.id}`);
    }
    const { dictionary } = await vite.ssrLoadModule('/src/data/dictionary.ts');
    assert.ok(dictionary.length > 1000);
    assert.equal(new Set(dictionary.map((entry) => entry.id)).size, dictionary.length);
    assert.ok(dictionary.every((entry) => entry.word && entry.ipa && entry.translation && entry.phoneticRu));
    console.log(`Validated ${programLessons.length} lessons and ${dictionary.length} dictionary entries`);
  } finally {
    await vite.close();
  }
});
