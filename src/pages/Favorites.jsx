import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/card';

export default function Favorites({ pizzas, favorites, toggleFav, theme, t, lang }) {
  const isDark = theme === 'dark';
  const favItems = pizzas.filter((item) => favorites.includes(item.id));

  return (
    <div className="favorites-page">
      <style>{`
        .favorites-page {
          padding: 30px 5%;
          min-height: 55vh;
        }
        .page-title {
          font-size: 30px;
          font-weight: 800;
          margin-bottom: 24px;
          color: ${isDark ? '#ffffff' : '#111827'};
        }
        .empty-box {
          text-align: center;
          padding: 60px 20px;
          background: ${isDark ? '#1f1a1a' : '#ffffff'};
          border-radius: 14px;
          border: 1px dashed ${isDark ? '#3f3232' : '#d1d5db'};
        }
        .empty-text {
          font-size: 18px;
          color: ${isDark ? '#9ca3af' : '#6b7280'};
          margin-bottom: 20px;
        }
        .back-btn {
          padding: 10px 24px;
          background: #dc2626;
          color: #fff;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
      `}</style>

      <h1 className="page-title">{t.nav.favorites} ({favItems.length})</h1>

      {favItems.length === 0 ? (
        <div className="empty-box">
          <p className="empty-text">{t.fav.empty}</p>
          <Link to="/menu" className="back-btn">{t.home.cta}</Link>
        </div>
      ) : (
        <div className="cards-grid">
          {favItems.map((item) => (
            <Card
              key={item.id}
              item={item}
              isFav={true}
              toggleFav={toggleFav}
              theme={theme}
              t={t}
              lang={lang}
            />
          ))}
        </div>
      )}
    </div>
  );
}