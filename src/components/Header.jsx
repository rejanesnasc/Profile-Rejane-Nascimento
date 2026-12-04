import React from 'react';
import { NavLink } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import './Header.css';
import profileImg from '../assets/about.jpg'; // small avatar for brand

export default function Header() {
  const { t } = useTranslation();
  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Left brand block */}
        <div className="brand">
          <img src={profileImg} alt="logo" className="brand-avatar" />
          <div className="brand-text">
            <span className="brand-name">REJANE</span>
            <span className="brand-portfolio">NASCIMENTO</span>
          </div>
        </div>
        {/* Center navigation links */}
        <nav className="nav-bar">
          <ul className="nav-list">
            <ul className="nav-list">
            <li><NavLink to="/" className={({ isActive }) => (isActive ? 'active' : undefined)}>{t('nav.home')}</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : undefined)}>{t('nav.about')}</NavLink></li>
            <li><NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : undefined)}>{t('nav.projects')}</NavLink></li>
            <li><NavLink to="/skills" className={({ isActive }) => (isActive ? 'active' : undefined)}>{t('nav.skills')}</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : undefined)}>{t('nav.contact')}</NavLink></li>
          </ul>
          </ul>
        </nav>
        {/* Right language selector */}
        <LanguageSwitcher />
      </div>
    </header>
  );
}
