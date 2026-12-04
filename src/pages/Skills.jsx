import React from 'react';
import { useTranslation } from 'react-i18next';
import './Skills.css';
import viteLogo from '../assets/vite.svg';
// Simple inline SVG icons (monochrome white) for each skill
const skillIcons = {
  HTML: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><path d="M1 0h22l-2 22-9 3-9-3L1 0z" /></svg>
  ),
  CSS: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><path d="M1 0h22l-2 22-9 3-9-3L1 0z" /></svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
  ),
  React: (
    // Use existing react.svg from assets if available
    <img src={viteLogo} alt="React" width="34" height="34" />
  ),
  Git: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><rect x="4" y="4" width="16" height="16" /></svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><path d="M12 0a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1 1.5-.8 1.7-1.1.1-.8.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.4 1.2a11.6 11.6 0 016.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.3 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0012 0z" /></svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><polygon points="12,0 24,24 0,24" /></svg>
  ),
  "Visual Studio Code": (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><path d="M2 2h20v20H2z" /></svg>
  ),
  Antigravity: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><path d="M12 2l8 10-8 10-8-10z" /></svg>
  ),
  Wix: (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
  ),
};

const skillList = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Git',
  'GitHub',
  'Vercel',
  'Visual Studio Code',
  'Antigravity',
  'Wix',
];

export default function Skills() {
  const { t } = useTranslation();
  return (
    <section className="skills page-section">
      <h2>{t('skills.title')}</h2>
      <div className="skills-grid">
        {skillList.map((skill) => (
          <div key={skill} className="skill-card">
            <div className="skill-icon">{skillIcons[skill]}</div>
            <div className="skill-name">{skill}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

