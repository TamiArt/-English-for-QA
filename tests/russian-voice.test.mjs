import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('Russian voice selection ranks only Russian voices and exposes at most five', async () => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try {
    const { rankRussianVoices } = await vite.ssrLoadModule('/src/lib/speechVoice.ts');
    const voices = [
      { name: 'English Natural', lang: 'en-US', voiceURI: 'en', default: true },
      { name: 'Russian Standard', lang: 'ru-RU', voiceURI: 'ru1', default: false },
      { name: 'Russian Online Natural', lang: 'ru-RU', voiceURI: 'ru2', default: false },
      { name: 'Russian Voice 3', lang: 'ru-RU', voiceURI: 'ru3', default: false },
      { name: 'Russian Voice 4', lang: 'ru-RU', voiceURI: 'ru4', default: false },
      { name: 'Russian Voice 5', lang: 'ru-RU', voiceURI: 'ru5', default: false },
      { name: 'Russian Voice 6', lang: 'ru-RU', voiceURI: 'ru6', default: false },
    ] as SpeechSynthesisVoice[];
    const ranked = rankRussianVoices(voices);
    assert.equal(ranked.length, 5);
    assert.equal(ranked[0].voiceURI, 'ru2');
    assert.ok(ranked.every(({ lang }) => lang.toLowerCase().startsWith('ru')));
    assert.equal(rankRussianVoices([]).length, 0);
    assert.equal(rankRussianVoices(voices.slice(0, 2)).length, 1);
  } finally {
    await vite.close();
  }
});
