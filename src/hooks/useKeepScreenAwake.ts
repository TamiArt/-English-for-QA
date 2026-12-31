import { useEffect, useState } from 'react';

export function useKeepScreenAwake(enabled: boolean): string {
  const [message, setMessage] = useState('');
  useEffect(() => {
    setMessage('');
    if (!enabled) return;
    if (!('wakeLock' in navigator)) {
      setMessage('Устройство не поддерживает удержание экрана.');
      return;
    }
    let active = true;
    let pending = false;
    let lock: WakeLockSentinel | undefined;
    const acquire = async () => {
      if (!active || pending || (lock && !lock.released) || document.visibilityState !== 'visible') return;
      pending = true;
      try {
        const next = await navigator.wakeLock.request('screen');
        if (!active || document.visibilityState !== 'visible') await next.release();
        else { lock = next; setMessage('Экран удерживается активным, пока доступно устройству.'); }
      } catch {
        if (active) setMessage('Не удалось удержать экран. Проверь настройки энергосбережения.');
      } finally { pending = false; }
    };
    const onVisibility = () => { if (document.visibilityState === 'visible') void acquire(); };
    void acquire();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisibility);
      if (lock && !lock.released) void lock.release().catch(() => {});
    };
  }, [enabled]);
  return message;
}
