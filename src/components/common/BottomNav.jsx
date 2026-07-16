import { NavLink } from 'react-router-dom';
import './BottomNav.css';

const TABS = [
  { path: '/home', label: 'Home', icon: '⌂' },
  { path: '/recipes', label: 'Week', icon: '▦' },
  { path: '/chat', label: 'Chat', icon: '💬' },
  { path: '/profile', label: 'Profile', icon: '☺' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) => `bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
        >
          <span className="bottom-nav__icon" aria-hidden="true">{tab.icon}</span>
          <span className="bottom-nav__label text-caption">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
