import React, { useState, useEffect } from 'react';
import './About.css';

const PROJECT_SLIDES = [
  { src: '/assets/proj3.png', label: 'AI Chat Application', tag: 'Python · FastAPI · React' },
  { src: '/assets/proj4.png', label: 'Weather Dashboard',   tag: 'JavaScript · OpenWeather'  },
];

export default function About() {
  const [current, setCurrent] = useState(0);

  // Auto-advance every 3 s
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent(prev => (prev + 1) % PROJECT_SLIDES.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const goTo = i => setCurrent(i);

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">

          {/* ── Left: Project image slideshow ── */}
          <div className="about-media animate-on-scroll">
            <div className="slideshow-wrap">
              {/* Corner decorations */}
              <div className="video-corner vc-tl" />
              <div className="video-corner vc-tr" />
              <div className="video-corner vc-bl" />
              <div className="video-corner vc-br" />

              {/* Slides */}
              {PROJECT_SLIDES.map((slide, i) => (
                <div
                  key={i}
                  className={`slide ${i === current ? 'slide-active' : ''}`}
                >
                  <img src={slide.src} alt={slide.label} className="slide-img" />
                  <div className="slide-caption">
                    <span className="slide-title">{slide.label}</span>
                    <span className="slide-tag">{slide.tag}</span>
                  </div>
                </div>
              ))}

              {/* Dot navigation */}
              <div className="slide-dots">
                {PROJECT_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === current ? 'dot-active' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Prev / Next arrows */}
              <button
                className="slide-arrow slide-prev"
                onClick={() => setCurrent(p => (p - 1 + PROJECT_SLIDES.length) % PROJECT_SLIDES.length)}
                aria-label="Previous"
              >‹</button>
              <button
                className="slide-arrow slide-next"
                onClick={() => setCurrent(p => (p + 1) % PROJECT_SLIDES.length)}
                aria-label="Next"
              >›</button>
            </div>

            {/* Stats row */}
            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-icon">🎓</span>
                <span className="stat-label">Internship</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">5+</span>
                <span className="stat-label">Technologies</span>
              </div>
            </div>
          </div>

          {/* ── Right: Text ── */}
          <div className="about-text animate-on-scroll">
            <p className="section-label">About Me</p>
            <h2 className="section-title">
              Crafting Digital <span>Experiences</span>
            </h2>
            <div className="divider" />
            <p className="about-desc">
              I'm <strong>Routu Uma Maniswara Santosh Pavan</strong>, a passionate Full Stack Developer
              with a strong foundation in building modern web applications. I blend technical
              expertise with an eye for design to create solutions that are both functional and beautiful.
            </p>
            <p className="about-desc">
              My journey in tech began with a curiosity for how things work on the internet,
              which evolved into a deep passion for crafting pixel-perfect, performant digital experiences.
              I thrive in collaborative environments and love solving complex problems with elegant code.
            </p>
            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">Name</span>
                <span className="info-value">Santosh Pavan</span>
              </div>
              <div className="info-item">
                <span className="info-label">Role</span>
                <span className="info-value">Full Stack Developer</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">India</span>
              </div>
              <div className="info-item">
                <span className="info-label">Internship</span>
                <span className="info-value status-intern">🎓 Available</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value status-open">🟢 Open to Work</span>
              </div>
            </div>
            <div className="about-actions">
              <a className="btn btn-primary" href="/assets/resume.pdf" target="_blank" rel="noreferrer">
                📄 Download Resume
              </a>
              <a className="btn btn-outline" href="#contact">Get In Touch</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
