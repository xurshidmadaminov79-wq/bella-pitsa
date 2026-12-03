import React from 'react';

export default function Card({ item, isFav, toggleFav, theme, t, lang }) {
  const isDark = theme === 'dark';

  return (
    <div className="pizza-card">
      <style>{`
        .pizza-card {
          background-color: ${isDark ? '#1f1a1a' : '#ffffff'};
          border: 1px solid ${isDark ? '#332929' : '#e5e7eb'};
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .pizza-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(220, 38, 38, 0.15);
        }
        .card-img-wrap {
          position: relative;
          width: 100%;
          height: 210px;
          background-color: #111;
        }
        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .fav-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(24, 20, 20, 0.8);
          border: none;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.2s;
        }
        .fav-badge:hover {
          transform: scale(1.12);
        }
        .card-body {
          padding: 18px;
        }
        .card-cat {
          font-size: 12px;
          text-transform: uppercase;
          color: #ea580c;
          font-weight: 700;
          letter-spacing: 0.8px;
        }
        .card-title {
          font-size: 19px;
          font-weight: 700;
          margin: 6px 0;
          color: ${isDark ? '#f9fafb' : '#111827'};
        }
        .card-desc {
          font-size: 14px;
          color: ${isDark ? '#9ca3af' : '#4b5563'};
          margin-bottom: 14px;
          line-height: 1.45;
        }
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid ${isDark ? '#332929' : '#f3f4f6'};
        }
        .card-price {
          font-size: 18px;
          font-weight: 800;
          color: ${isDark ? '#ffffff' : '#111827'};
        }
        .fav-action-btn {
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          background-color: ${isFav ? '#4b5563' : '#dc2626'};
          color: #ffffff;
          transition: 0.2s;
        }
        .fav-action-btn:hover {
          opacity: 0.9;
        }
      `}</style>

      <div className="card-img-wrap">
        <img src={item.image} alt={item.name} className="card-img" />
        <button className="fav-badge" onClick={() => toggleFav(item.id)}>
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="card-body">
        <span className="card-cat">{item.category}</span>
        <h3 className="card-title">{item.name}</h3>
        <p className="card-desc">{item.desc[lang]}</p>

        <div className="card-footer">
          <span className="card-price">{item.price.toLocaleString()} UZS</span>
          <button className="fav-action-btn" onClick={() => toggleFav(item.id)}>
            {isFav ? t.card.removeFav : t.card.addFav}
          </button>
        </div>
      </div>
    </div>
  );
}