const FEMALE_VOICE_NAMES = [
  'microsoft hazel',
  'microsoft irina',
  'milena',
  'katya',
  'google русский',
  'microsoft zira',
  'microsoft aria',
  'microsoft jenny',
  'google uk english female',
  'google us english female',
  'google english female',
  'samantha',
  'karen',
  'susan',
  'serena',
  'ava',
  'jenny',
  'aria',
  'libby',
  'hazel',
  'zira',
];

const MALE_VOICE_NAMES = [
  'microsoft david',
  'microsoft george',
  'microsoft mark',
  'microsoft guy',
  'microsoft daniel',
  'google uk english male',
  'google us english male',
  'daniel',
  'alex',
  'david',
  'mark',
  'george',
];

const femaleVoiceScore = (voice: SpeechSynthesisVoice, lang: string) => {
  const name = voice.name.toLowerCase();
  const voiceLang = voice.lang.toLowerCase();
  const target = lang.toLowerCase();

  if (!voiceLang.startsWith(target.split('-')[0])) return -100;

  let score = voiceLang === target ? 40 : 20;

  if (FEMALE_VOICE_NAMES.some((known) => name.includes(known))) score += 1000;
  if (MALE_VOICE_NAMES.some((known) => name.includes(known))) score -= 1000;

  if (/female|woman|girl/i.test(name)) score += 500;
  if (/male|man/i.test(name)) score -= 500;
  if (/natural|online|premium|enhanced/i.test(name)) score += 25;

  return score;
};

const letterSpeech: Record<string, string> = {
  A: 'ay',
  B: 'bee',
  C: 'see',
  D: 'dee',
  E: 'ee',
  F: 'ef',
  G: 'gee',
  H: 'aitch',
  I: 'eye',
  J: 'jay',
  K: 'kay',
  L: 'el',
  M: 'em',
  N: 'en',
  O: 'oh',
  P: 'pee',
  Q: 'cue',
  R: 'ar',
  S: 'ess',
  T: 'tee',
  U: 'you',
  V: 'vee',
  W: 'double you',
  X: 'ex',
  Y: 'why',
  Z: 'zed',
};

export const normalizeSpeechText = (text: string) => {
  const value = text.trim();
  if (/^[A-Z]$/.test(value)) return letterSpeech[value];
  return text;
};

const getVoicesForLanguage = (lang: string) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];

  const voices = window.speechSynthesis.getVoices();
  const target = lang.toLowerCase();

  return voices.filter((voice) => {
    const voiceLang = voice.lang.toLowerCase();
    return voiceLang === target || voiceLang.startsWith(target.split('-')[0]);
  });
};

const selectFemaleVoice = (voices: SpeechSynthesisVoice[], lang: string) =>
  [...voices]
    .map((voice) => ({ voice, score: femaleVoiceScore(voice, lang) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)[0]?.voice ?? null;


export function makeUtterance(text: string, lang: string, rate: number): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;
  const voice = selectFemaleVoice(getVoicesForLanguage(lang), lang);
  if (voice) utterance.voice = voice;
  return utterance;
}

export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}
