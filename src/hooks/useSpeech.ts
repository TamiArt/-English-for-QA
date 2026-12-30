import { useCallback, useEffect, useRef, useState } from 'react';
import { claimSpeech, ownsSpeech, releaseSpeech } from '../lib/speechOwner';
import { makeUtterance, normalizeSpeechText, speechAvailable } from '../lib/speechVoice';

export const useSpeech = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingText, setPlayingText] = useState('');
  const tokenRef = useRef<symbol | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const clear = useCallback(() => {
    tokenRef.current = null;
    utteranceRef.current = null;
    setIsPlaying(false);
    setPlayingText('');
  }, []);

  const stop = useCallback(() => {
    releaseSpeech(tokenRef.current);
    clear();
  }, [clear]);

  const speak = useCallback((text: string, lang = 'en-GB') => {
    const speechText = normalizeSpeechText(text);
    if (!speechAvailable() || !speechText.trim()) return;

    const token = claimSpeech(clear);
    tokenRef.current = token;
    const utterance = makeUtterance(speechText, lang, 0.82);
    utterance.pitch = 1.04;
    utteranceRef.current = utterance;
    setIsPlaying(true);
    setPlayingText(text);
    const finish = () => {
      if (!ownsSpeech(token)) return;
      releaseSpeech(token, false);
      clear();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      finish();
    }
  }, [clear]);

  useEffect(() => {
    if (speechAvailable()) window.speechSynthesis.getVoices();
    // Unmounting an inactive vocabulary card must not stop the textbook.
    return () => { releaseSpeech(tokenRef.current); tokenRef.current = null; };
  }, []);

  return { speak, stop, isPlaying, playingText };
};
