import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      © {new Date().getFullYear()} Rejane Nascimento – Front‑end Developer
    </footer>
  );
}
