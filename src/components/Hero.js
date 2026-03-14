import React, { useEffect, useRef } from 'react';
import './Hero.css';

const ROLES = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Tech Innovator'];

export default function Hero() {
  const roleRef = useRef(null);
  const idxRef      = useRef(0);
  const charIdxRef  = useRef(0);
  const deletingRef = useRef(false);
  const timerRef    = useRef(null);

  useEffect(() => {
    const type = () => {
      const current = ROLES[idxRef.current];
      if (!roleRef.current) return;
      if (!deletingRef.current) {
        roleRef.current.textContent = current.slice(0, charIdxRef.current++);
        if (charIdxRef.current > current.length) {
          deletingRef.current = true;
          timerRef.current = setTimeout(type, 1400);
          return;
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIdxRef.current--);
        if (charIdxRef.current < 0) {
          deletingRef.current = false;
          idxRef.current = (idxRef.current + 1) % ROLES.length;
          charIdxRef.current = 0;
        }
      }
      timerRef.current = setTimeout(type, deletingRef.current ? 60 : 90);
    };
    timerRef.current = setTimeout(type, 500);
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <section className="hero section" id="home">
      {/* Animated blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="container hero-grid">
        {/* Left: Text */}
        <div className="hero-text">
          <p className="hero-greeting animate-fade-up" style={{animationDelay:'0.1s'}}>
            👋 Hello, I'm
          </p>
          <h1 className="hero-name animate-fade-up" style={{animationDelay:'0.25s'}}>
            Santosh<br /><span className="name-accent">Pavan</span>
          </h1>
          <p className="hero-role animate-fade-up" style={{animationDelay:'0.4s'}}>
            <span ref={roleRef} className="typed-text" />
            <span className="cursor" />
          </p>
          <p className="hero-bio animate-fade-up" style={{animationDelay:'0.55s'}}>
            Passionate developer crafting beautiful, performant web experiences. 
            Turning complex problems into elegant solutions with clean code and modern design.
          </p>
          <div className="hero-actions animate-fade-up" style={{animationDelay:'0.7s'}}>
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn btn-outline" href="#contact">Let's Talk</a>
          </div>
          <div className="hero-socials animate-fade-up" style={{animationDelay:'0.85s'}}>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-icon" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="mailto:santoshpavanroutu@gmail.com" className="social-icon" title="Email">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>
            </a>
          </div>
        </div>

        {/* Right: Profile card */}
        <div className="hero-visual">
          <div className="profile-orbit">
            <div className="orbit-ring ring-1">
              <div className="orbit-dot dot-1" />
            </div>
            <div className="orbit-ring ring-2">
              <div className="orbit-dot dot-2" />
            </div>
            <div className="profile-card-wrap">
              <div className="profile-card">
                <img src="/assets/profile.jpg" alt="Santosh Pavan" className="profile-img" />
              </div>
              <div className="profile-badge badge-exp">
                <span className="badge-icon">👨‍💻</span>
                <span className="badge-label">Internship</span>
              </div>
              <div className="profile-badge badge-proj">
                <span className="badge-num">10+</span>
                <span className="badge-label">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        <span>Scroll down</span>
      </div>
    </section>
  );
}
