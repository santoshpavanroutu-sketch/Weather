import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-logo">
          Santosh<span className="footer-dot">.</span>
        </div>
        <p className="footer-copy">
          © {year} Routu Uma Maniswara Santosh Pavan. Built with ❤️ and React.
        </p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-bar" />
    </footer>
  );
}
