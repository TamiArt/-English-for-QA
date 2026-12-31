const FEMALE_VOICE_NAMES = [
  'microsoft hazel', 'microsoft irina', 'milena', 'katya', 'google русский',
  'microsoft zira', 'microsoft aria', 'microsoft jenny', 'samantha', 'karen',
  'susan', 'serena', 'ava', 'jenny', 'aria', 'libby', 'hazel', 'zira',
];

const MALE_VOICE_NAMES = [
  'microsoft david', 'microsoft george', 'microsoft mark', 'microsoft guy',
  'microsoft daniel', 'daniel', 'alex', 'david', 'mark', 'george',
];

const letterSpeech: Record<string, string> = {
  A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'ef', G: 'gee',
  H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el', M: 'em', N: 'en',
  O: 'oh', P: 'pee', Q: 'cue', R: 'ar', S: 'ess', T: 'tee', U: 'you',
  V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zed',
};

export const normalizeSpeechText = (text: string) => {
  const value = text.trim();
  return /^[A-Z]$/.test(value) ? letterSpeech[value] : text;
};

export function rankRussianVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  return voices
    .filter(({ lang }) => lang.toLowerCase().startsWith('ru'))
    .sort((a, b) => {
      const score = (voice: SpeechSynthesisVoice) => {
        const name = voice.name.toLowerCase();
        let value = voice.lang.toLowerCase() === 'ru-ru' ? 30 : 10;
        if (/natural|online|premium|enhanced/i.test(name)) value += 20;
        if (FEMALE_VOICE_NAMES.some((known) => name.includes(known))) value += 8;
        if (MALE_VOICE_NAMES.some((known) => name.includes(known))) value += 7;
        if (voice.default) value += 2;
        return value;
      };
      return score(b) - score(a) || a.name.localeCompare(b.name);
    })
    .slice(0, 5);
}

const getVoicesForLanguage = (lang: string) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const target = lang.toLowerCase();
  return window.speechSynthesis.getVoices().filter((voice) => {
    const voiceLang = voice.lang.toLowerCase();
    return voiceLang === target || voiceLang.startsWith(target.split('-')[0]);
  });
};

export function makeUtterance(
  text: string,
  lang: string,
  rate: number,
  preferredVoiceURI?: string,
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;
  const voices = getVoicesForLanguage(lang);
  const selected = preferredVoiceURI
    ? voices.find((voice) => voice.voiceURI === preferredVoiceURI)
    : null;
  if (selected) utterance.voice = selected;
  else if (lang.toLowerCase().startsWith('ru')) utterance.voice = rankRussianVoices(voices)[0] ?? null;
  return utterance;
}

export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}
