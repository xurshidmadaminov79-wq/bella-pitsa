import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header({ lang, setLang, theme, setTheme, favCount, t }) {
  const location = useLocation();
  const isDark = theme === 'dark';

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/menu', label: t.nav.menu },
    { path: '/favorites', label: `${t.nav.favorites} (${favCount})` },
    { path: '/about', label: t.nav.about },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="site-header">
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 5%;
          background-color: ${isDark ? '#181414' : '#ffffff'};
          border-bottom: 1px solid ${isDark ? '#2e2424' : '#fee2e2'};
          box-shadow: 0 2px 10px rgba(0,0,0,0.06);
          flex-wrap: wrap;
          gap: 15px;
        }
        .logo {
          font-size: 24px;
          font-weight: 800;
          text-decoration: none;
          color: #dc2626;
          letter-spacing: 0.5px;
        }
        .nav-menu {
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
        }
        .nav-link {
          text-decoration: none;
          font-weight: 600;
          font-size: 15px;
          color: ${isDark ? '#e5e7eb' : '#374151'};
          padding: 6px 12px;
          border-radius: 6px;
          transition: 0.2s;
        }
        .nav-link:hover, .nav-link.active {
          background-color: ${isDark ? '#2b1c1c' : '#fef2f2'};
          color: #dc2626;
        }
        .controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .lang-select, .theme-btn {
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid ${isDark ? '#3f3232' : '#d1d5db'};
          background-color: ${isDark ? '#241e1e' : '#f9fafb'};
          color: ${isDark ? '#f9fafb' : '#111827'};
          font-weight: 600;
          cursor: pointer;
          outline: none;
        }
        .theme-btn:hover {
          border-color: #dc2626;
        }
      `}</style>

      <Link to="/" className="logo">🍕 BELLA PIZZA</Link>

      <nav className="nav-menu">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="controls">
        <select
          className="lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="eng">ENG</option>
          <option value="it">IT</option>
        </select>

        <button
          className="theme-btn"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  );
}