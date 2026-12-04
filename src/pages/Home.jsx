import React from 'react';
import { useTranslation } from 'react-i18next';
import './Home.css';
import profileImg from '../assets/about.jpg';

export default function Home() {
  const { t, i18n } = useTranslation();

  const switchLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <section className="home">
      <div className="hero-grid">
        {/* Left Column */}
        <div className="hero-left">
          <div className="badge"><span className="hero-badge__dot" aria-hidden="true"></span>{t('home.badge')}</div>
          <h1 className="hero-title">
            {t('home.title')}<br />&amp; {t('home.subtitle')}
          </h1>
          {/* <p className="hero-subtitle">{t('home.subtitle')}</p> */}
          <div className="tags">
            <span className="tag">{t('home.tag1')}</span>
            <span className="tag-sep" aria-hidden="true">·</span>
            <span className="tag">{t('home.tag2')}</span>
            <span className="tag-sep" aria-hidden="true">·</span>
            <span className="tag">{t('home.tag3')}</span>
          </div>
          <div className="cta">
            <button className="primary-btn">{t('home.cta')}</button>
            <a href="https://github.com/rejanesnasc" target="_blank" rel="noopener noreferrer">
              <button className="hero-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.76-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013-.404c1.02.005 2.045.138 3 .404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.236 1.91 1.236 3.22 0 4.61-2.803 5.628-5.475 5.922.43.37.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </button>
            </a>
            <a href="https://linkedin.com/in/rejanenascimento" target="_blank" rel="noopener noreferrer">
              <button className="hero-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.024-3.036-1.849-3.036-1.851 0-2.135 1.445-2.135 2.938v5.667h-3.554V9h3.413v1.561h.049c.476-.9 1.637-1.849 3.367-1.849 3.599 0 4.263 2.368 4.263 5.452v6.288zM5.337 7.433c-1.144 0-2.07-.928-2.07-2.07 0-1.144.926-2.07 2.07-2.07s2.07.926 2.07 2.07c0 1.142-.926 2.07-2.07 2.07zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.225.792 24 1.771 24h20.451C23.208 24 24 23.225 24 22.271V1.729C24 .774 23.208 0 22.225 0z"/>
                </svg>
              </button>
            </a>
          </div>
        </div>
        {/* Right Column – Profile Card */}
        <div className="hero-right">
          <div className="profile-card">
            <div className="profile-left">
              <img src={profileImg} alt={t('home.profileName')} className="profile-photo" />
              <h3 className="profile-name">{t('home.profileName')}</h3>
              {/* <p className="profile-location">{t('home.profileLocation')}</p> */}
            </div>
            <div className="profile-right">
              <p className="profile-bio profile-card__bio">{t('home.bio')}</p>
              <div className="metrics profile-card__metrics">
                <div className="metric">
                  <span className="metric-title">{t('home.experienceTitle')}</span>
                  <span className="metric-value">{t('home.experience')}</span>
                </div>
                <div className="metric">
                  <span className="metric-title">{t('home.clientsTitle')}</span>
                  <span className="metric-value">{t('home.clients')}</span>
                </div>
                <div className="metric">
                  <span className="metric-title">{t('home.focusTitle')}</span>
                  <span className="metric-value">{t('home.focus')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer stripe */}
      <div className="hero-footer">
        <hr className="divider" />
        <div className="footer-content">
          {/* Footer content can be added here */}
        </div>
      </div>
    </section>
  );
}
