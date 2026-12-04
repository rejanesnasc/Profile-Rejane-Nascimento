import React from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };
  const label = i18n.language === 'pt' ? 'PT' : 'EN';
  return (
    <button className="lang-pill" onClick={toggleLanguage} title={t('language.' + i18n.language)}>
      🌐 {label}
    </button>
  );
}

