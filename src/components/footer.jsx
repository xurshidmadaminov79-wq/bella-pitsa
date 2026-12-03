import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer({ theme, t }) {
  const isDark = theme === 'dark';

  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          background-color: ${isDark ? '#120e0e' : '#1f2937'};
          color: #d1d5db;
          padding: 40px 5% 20px;
          margin-top: 60px;
          border-top: 1px solid ${isDark ? '#2e2424' : '#374151'};
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 30px;
          margin-bottom: 30px;
        }
        .footer-title {
          color: #ef4444;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 8px;
        }
        .footer-links a {
          color: #9ca3af;
          text-decoration: none;
          transition: 0.2s;
        }
        .footer-links a:hover {
          color: #ef4444;
        }
        .footer-bottom {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid #374151;
          font-size: 14px;
          color: #6b7280;
        }
      `}</style>

      <div className="footer-grid">
        <div>
          <div className="footer-title">🍕 BELLA PIZZA</div>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#9ca3af' }}>
            {t.footer.desc}
          </p>
        </div>

        <div>
          <div className="footer-title">{t.footer.pages}</div>
          <ul className="footer-links">
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/menu">{t.nav.menu}</Link></li>
            <li><Link to="/favorites">{t.nav.favorites}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <div className="footer-title">{t.footer.contactTitle}</div>
          <p style={{ fontSize: '14px', color: '#9ca3af', margin: '4px 0' }}>📍 Toshkent, Chilonzor 9-kvartal</p>
          <p style={{ fontSize: '14px', color: '#9ca3af', margin: '4px 0' }}>📞 +998 71 200 55 55</p>
          <p style={{ fontSize: '14px', color: '#9ca3af', margin: '4px 0' }}>🕒 10:00 — 02:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Bella Pizza. {t.footer.rights}
      </div>
    </footer>
  );
}