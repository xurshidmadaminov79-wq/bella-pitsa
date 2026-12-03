import React, { useState } from 'react';
import Card from '../components/card';

export default function Menu({ pizzas, favorites, toggleFav, theme, t, lang }) {
  const [filter, setFilter] = useState('ALL');
  const isDark = theme === 'dark';

  const categories = ['ALL', 'Classic', 'Meat', 'Cheese', 'Spicy'];
  const filteredPizzas = filter === 'ALL'
    ? pizzas
    : pizzas.filter((p) => p.category === filter);

  return (
    <div className="menu-page">
      <style>{`
        .menu-page {
          padding: 30px 5%;
        }
        .menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 30px;
        }
        .page-title {
          font-size: 30px;
          font-weight: 800;
          color: ${isDark ? '#ffffff' : '#111827'};
        }
        .filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .filter-btn {
          padding: 8px 16px;
          border-radius: 20px;
          border: 1px solid ${isDark ? '#3f3232' : '#d1d5db'};
          background: ${isDark ? '#241e1e' : '#ffffff'};
          color: ${isDark ? '#e5e7eb' : '#374151'};
          font-weight: 600;
          cursor: pointer;
        }
        .filter-btn.active {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
      `}</style>

      <div className="menu-header">
        <h1 className="page-title">{t.nav.menu}</h1>
        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'ALL' ? t.menu.all : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="cards-grid">
        {filteredPizzas.map((item) => (
          <Card
            key={item.id}
            item={item}
            isFav={favorites.includes(item.id)}
            toggleFav={toggleFav}
            theme={theme}
            t={t}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
}