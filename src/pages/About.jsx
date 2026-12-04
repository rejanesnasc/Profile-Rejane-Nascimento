import React from 'react';
import { useTranslation } from 'react-i18next';
import aboutImg from '../assets/about.jpg';
import './About.css';

export default function About() {
  const { t } = useTranslation();

  const educationItems = t('about.educationItems', { returnObjects: true });
  const experienceItems = t('about.experienceItems', { returnObjects: true });

  return (
    <section className="about page-section">
      <div className="about-grid">
        <div className="about-left">
          <h2>{t('about.title')}</h2>
          <p> <div className="background-group">
            <div className="group-header">
              <svg
                className="arrow-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 10 20 15 15 20" />
                <path d="M4 4v7a4 4 0 0 0 4 4h12" />
              </svg>
              <h3>{t('about.educationTitle')}</h3>
            </div>
            <ul className="background-list">
              {Array.isArray(educationItems) &&
                educationItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
            </ul>
          </div>
          <div className="background-group">
            <div className="group-header">
              <svg
                className="arrow-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 10 20 15 15 20" />
                <path d="M4 4v7a4 4 0 0 0 4 4h12" />
              </svg>
              <h3>{t('about.experienceTitle')}</h3>
            </div>
            <ul className="background-list">
              {Array.isArray(experienceItems) &&
                experienceItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
            </ul>
          </div>
          </p>
        </div>
        <img src={aboutImg} alt="Rejane" className="about-image" />
      </div>
    </section>
  );
}
