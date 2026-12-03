import React from 'react';

export default function About({ theme, t }) {
  const isDark = theme === 'dark';

  return (
    <div className="about-page">
      <style>{`
        .about-page {
          padding: 40px 5%;
          max-width: 1000px;
          margin: 0 auto;
        }
        .about-card {
          background: ${isDark ? '#1f1a1a' : '#ffffff'};
          border: 1px solid ${isDark ? '#332929' : '#e5e7eb'};
          border-radius: 16px;
          padding: 40px;
        }
        .about-title {
          font-size: 32px;
          font-weight: 800;
          color: #dc2626;
          margin-bottom: 16px;
        }
        .about-text {
          font-size: 17px;
          line-height: 1.7;
          color: ${isDark ? '#d1d5db' : '#374151'};
          margin-bottom: 30px;
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 20px;
        }
        .stat-box {
          padding: 20px;
          border-radius: 12px;
          background: ${isDark ? '#141010' : '#fef2f2'};
          text-align: center;
        }
        .stat-num {
          font-size: 28px;
          font-weight: 800;
          color: #dc2626;
        }
        .stat-label {
          font-size: 14px;
          color: ${isDark ? '#9ca3af' : '#4b5563'};
          margin-top: 4px;
        }
      `}</style>

      <div className="about-card">
        <h1 className="about-title">{t.about.title}</h1>
        <p className="about-text">{t.about.desc}</p>

        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-num">30 min</div>
            <div className="stat-label">{t.about.delivery}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">25+</div>
            <div className="stat-label">{t.about.varieties}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">100%</div>
            <div className="stat-label">{t.about.fresh}</div>
          </div>
        </div>
      </div>
    </div>
  );
}