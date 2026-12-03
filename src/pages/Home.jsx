import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/card';

export default function Home({ pizzas, favorites, toggleFav, theme, t, lang }) {
  const isDark = theme === 'dark';
  const popularPizzas = pizzas.slice(0, 3);

  return (
    <div className="home-page">
      <style>{`
        .hero-section {
          padding: 70px 5%;
          text-align: center;
          background: ${isDark
            ? 'linear-gradient(135deg, #2b1515 0%, #120e0e 100%)'
            : 'linear-gradient(135deg, #fee2e2 0%, #fff7ed 100%)'};
          border-radius: 18px;
          margin: 24px 5%;
        }
        .hero-title {
          font-size: clamp(28px, 4vw, 46px);
          font-weight: 800;
          margin-bottom: 16px;
          color: ${isDark ? '#ffffff' : '#111827'};
        }
        .hero-subtitle {
          font-size: 18px;
          max-width: 650px;
          margin: 0 auto 28px;
          color: ${isDark ? '#d1d5db' : '#4b5563'};
        }
        .hero-btn {
          display: inline-block;
          padding: 14px 32px;
          background-color: #dc2626;
          color: #ffffff;
          font-weight: 700;
          border-radius: 10px;
          text-decoration: none;
          transition: 0.2s;
        }
        .hero-btn:hover {
          background-color: #b91c1c;
        }
        .section-container {
          padding: 30px 5%;
        }
        .section-heading {
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 24px;
          color: ${isDark ? '#f9fafb' : '#111827'};
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
      `}</style>

      <section className="hero-section">
        <h1 className="hero-title">{t.home.heroTitle}</h1>
        <p className="hero-subtitle">{t.home.heroSub}</p>
        <Link to="/menu" className="hero-btn">{t.home.cta}</Link>
      </section>

      <section className="section-container">
        <h2 className="section-heading">{t.home.featured}</h2>
        <div className="cards-grid">
          {popularPizzas.map((item) => (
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
      </section>
    </div>
  );
}