import React, { useState } from 'react';

export default function Contact({ theme, t }) {
  const isDark = theme === 'dark';
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <style>{`
        .contact-page {
          padding: 40px 5%;
          max-width: 650px;
          margin: 0 auto;
        }
        .contact-box {
          background: ${isDark ? '#1f1a1a' : '#ffffff'};
          border: 1px solid ${isDark ? '#332929' : '#e5e7eb'};
          border-radius: 16px;
          padding: 35px;
        }
        .contact-title {
          font-size: 28px;
          font-weight: 800;
          margin-bottom: 20px;
          color: ${isDark ? '#ffffff' : '#111827'};
        }
        .form-group {
          margin-bottom: 16px;
        }
        .form-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid ${isDark ? '#3f3232' : '#d1d5db'};
          background: ${isDark ? '#141010' : '#f9fafb'};
          color: ${isDark ? '#ffffff' : '#111827'};
          font-size: 15px;
          box-sizing: border-box;
        }
        .submit-btn {
          width: 100%;
          padding: 14px;
          background: #dc2626;
          color: #ffffff;
          font-weight: 700;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
        }
        .success-msg {
          margin-top: 15px;
          padding: 12px;
          background: #16a34a;
          color: white;
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
        }
      `}</style>

      <div className="contact-box">
        <h1 className="contact-title">{t.contact.title}</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" className="form-input" placeholder={t.contact.name} required />
          </div>
          <div className="form-group">
            <input type="tel" className="form-input" placeholder={t.contact.phone} required />
          </div>
          <div className="form-group">
            <textarea rows="4" className="form-input" placeholder={t.contact.msg} required></textarea>
          </div>
          <button type="submit" className="submit-btn">{t.contact.send}</button>
        </form>
        {sent && <div className="success-msg">{t.contact.success}</div>}
      </div>
    </div>
  );
}