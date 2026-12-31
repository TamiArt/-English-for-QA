import { Flame, Headphones, Menu, Settings, X } from 'lucide-react';

interface TopbarProps {
  active: string;
  streak: number;
  email: string;
  onAccount: () => void;
  onMenu: () => void;
  menuOpen: boolean;
  onAudio: () => void;
  audioOpen: boolean;
}

export const Topbar = ({
  active,
  streak,
  email,
  onAccount,
  onMenu,
  menuOpen,
  onAudio,
  audioOpen,
}: TopbarProps) => (
  <header className="topbar">
    <button
      className="mobile-menu"
      type="button"
      onClick={onMenu}
      aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
      aria-expanded={menuOpen}
      aria-controls="mobile-navigation"
    >
      {menuOpen ? <X size={20} /> : <Menu size={20} />}
    </button>

    <span className="breadcrumb">
      Путь обучения <b>/</b> {active}
    </span>

    <div className="top-actions">
      <button className="audio-entry" type="button" onClick={onAudio} aria-expanded={audioOpen} aria-controls={audioOpen ? "audio-textbook" : undefined} aria-label="Открыть аудиоучебник"><Headphones size={18} /><span>Аудиоучебник</span></button>
      <span className="streak">
        <Flame size={17} fill="currentColor" />
        {streak} дн.
      </span>

      <button
        className="icon-button"
        type="button"
        aria-label="Профиль"
        onClick={onAccount}
      >
        <Settings size={18} />
      </button>

      <button
        className="mini-avatar"
        type="button"
        onClick={onAccount}
        aria-label={email ? `Профиль ${email}` : 'Выбрать локальный профиль'}
      >
        {email ? email.slice(0, 1).toUpperCase() : 'A'}
      </button>
    </div>
  </header>
);
