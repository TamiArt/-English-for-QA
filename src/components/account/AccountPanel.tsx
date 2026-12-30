import { LogIn, LogOut, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../ui/Button';

interface AccountPanelProps {
  email: string;
  onRegister: (email: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const AccountPanel = ({ email, onRegister, onLogout, onClose }: AccountPanelProps) => {
  const [value, setValue] = useState(email);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      onRegister(value);
      onClose();
    }
  };

  return (
    <div className="account-backdrop" role="presentation" onClick={onClose}>
      <section className="account-panel" role="dialog" aria-modal="true" aria-labelledby="account-title" onClick={(event) => event.stopPropagation()}>
        <button className="account-close" type="button" onClick={onClose} aria-label="Закрыть"><X size={17} /></button>
        <span className="eyebrow">Ваш профиль</span>
        <h2 id="account-title">Локальный профиль</h2>
        <p>Прогресс сохраняется в этом браузере. Email — имя профиля, а не защищённый вход. Синхронизация между устройствами пока недоступна.</p>
        {email ? (
          <>
            <strong className="account-email">{email}</strong>
            <Button variant="ghost" onClick={() => { onLogout(); onClose(); }}><LogOut size={16} /> Выйти из профиля</Button>
          </>
        ) : (
          <form onSubmit={submit}>
            <input type="email" aria-label="Email локального профиля" value={value} onChange={(event) => setValue(event.target.value)} placeholder="you@example.com" required />
            <Button type="submit"><LogIn size={16} /> Выбрать профиль</Button>
          </form>
        )}
      </section>
    </div>
  );
};
