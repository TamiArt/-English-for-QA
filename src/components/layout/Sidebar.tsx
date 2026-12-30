import { BookOpen, GraduationCap, LayoutDashboard, Settings, Sparkles, Target } from 'lucide-react';

const items = [
  { label: 'Обзор', icon: LayoutDashboard, target: 'top' },
  { label: 'Мой путь', icon: Target, target: 'roadmap' },
  { label: 'Программа', icon: GraduationCap, target: 'program' },
  { label: 'Словарь', icon: BookOpen, target: 'dictionary' },
];

interface SidebarProps {
  active: string;
  email: string;
  onAccount: () => void;
  onNavigate: (label: string, target: string) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({
  active,
  email,
  onAccount,
  onNavigate,
  mobileOpen,
  onClose,
}: SidebarProps) => (
  <>
    {mobileOpen && (
      <button
        className="mobile-menu-backdrop"
        type="button"
        aria-label="Закрыть меню"
        onClick={onClose}
      />
    )}

    <aside
      id="mobile-navigation"
      className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}
    >
      <div className="brand">
        <span className="brand-mark">a</span>
        <span>arTami</span>
      </div>

      <div className="profile">
        <div className="avatar">QA</div>
        <div>
          <strong>{email ? email.split('@')[0] : 'Привет!'}</strong>
          <small>{email ? 'Локальный профиль' : 'Гость'}</small>
        </div>
      </div>

      <nav aria-label="Основная навигация">
        {items.map(({ label, icon: Icon, target }) => (
          <button
            className={active === label ? 'active' : ''}
            type="button"
            onClick={() => onNavigate(label, target)}
            aria-current={active === label ? 'page' : undefined}
            key={label}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button type="button" onClick={onAccount}>
          <Settings size={17} />
          Профиль
        </button>

        <div className="free-note">
          <Sparkles size={16} />
          <span>
            <b>Учись в своём темпе</b>
            <small>Все материалы бесплатны</small>
          </span>
        </div>
      </div>
    </aside>
  </>
);
