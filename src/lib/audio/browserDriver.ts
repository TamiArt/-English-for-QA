import { claimSpeech, ownsSpeech, releaseSpeech } from '../speechOwner';
import { makeUtterance, speechAvailable } from '../speechVoice';
import type { ReaderDriver } from './reader';

export function createBrowserReaderDriver(getRussianVoiceURI: () => string = () => ''): ReaderDriver {
  let token: symbol | null = null;
  let utterance: SpeechSynthesisUtterance | null = null;
  return {
    speak(chunk, rate, onEnd, onError, onInterrupt) {
      if (!speechAvailable()) { onError('Этот браузер не поддерживает синтез речи. Открой приложение в другом браузере.'); return; }
      const current = claimSpeech(() => { token = null; utterance = null; onInterrupt(); });
      token = current;
      utterance = makeUtterance(chunk.text, chunk.lang, rate, getRussianVoiceURI());
      const finish = (error?: string) => {
        if (!ownsSpeech(current)) return;
        releaseSpeech(current, false);
        token = null;
        utterance = null;
        if (error) onError(error); else onEnd();
      };
      utterance.onend = () => finish();
      utterance.onerror = (event) => finish(
        event.error === 'language-unavailable' || event.error === 'voice-unavailable'
          ? 'Не найден голос для этого языка. Установи русский и английский голоса в настройках устройства.'
          : 'Устройство остановило чтение. Нажми продолжить, чтобы повторить этот фрагмент.',
      );
      try { window.speechSynthesis.speak(utterance); }
      catch { finish('Не удалось запустить чтение. Проверь настройки звука.'); }
    },
    cancel() { releaseSpeech(token); token = null; utterance = null; },
  };
}
