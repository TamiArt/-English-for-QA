// The browser exposes one global speech queue. Only its current owner may cancel it.
type Owner = { token: symbol; interrupt: () => void };
let owner: Owner | null = null;

function cancelBrowserSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function claimSpeech(interrupt: () => void): symbol {
  const previous = owner;
  const token = Symbol('speech');
  owner = { token, interrupt };
  if (previous) {
    previous.interrupt();
    cancelBrowserSpeech();
  }
  return token;
}

export function ownsSpeech(token: symbol | null): boolean {
  return token !== null && owner?.token === token;
}

export function releaseSpeech(token: symbol | null, cancel = true): void {
  if (!ownsSpeech(token)) return;
  owner = null;
  if (cancel) cancelBrowserSpeech();
}
