import React from 'react';
import './Projects.css';

const PROJECTS = [
  {
    title: 'E-Commerce Platform',
    desc: 'A full-stack e-commerce web application with user authentication, product catalog, cart management, and Razorpay payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    color: '#64b4ff',
    icon: '🛒',
    live: '#',
    code: '#',
  },
  {
    title: 'Task Management App',
    desc: 'A Kanban-style project management tool with drag-and-drop tasks, real-time updates, and team collaboration features.',
    tags: ['React', 'Firebase', 'CSS3'],
    color: '#a78bfa',
    icon: '📋',
    live: '#',
    code: '#',
  },
  {
    title: 'AI Chat Application',
    desc: 'A real-time chat app powered by AI with smart reply suggestions, sentiment analysis, and a beautiful glassmorphic UI.',
    tags: ['Python', 'FastAPI', 'React', 'WebSocket'],
    color: '#34d399',
    icon: '🤖',
    live: '#',
    code: '#',
  },
  {
    title: 'Weather Dashboard',
    desc: 'An interactive weather dashboard with city search, 7-day forecast, hourly data, and animated weather condition icons.',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3'],
    color: '#fb923c',
    icon: '🌤️',
    live: '#',
    code: '#',
  },
  {
    title: 'Portfolio Website',
    desc: 'This very portfolio — built with React, featuring smooth animations, responsive design, and a vibrant design system.',
    tags: ['React', 'CSS3', 'Animations'],
    color: '#f472b6',
    icon: '🎯',
    live: '#',
    code: '#',
  },
  {
    title: 'Food Delivery App UI',
    desc: 'A pixel-perfect UI clone of a food delivery app with smooth page transitions, Figma design, and mobile-first layout.',
    tags: ['React', 'Figma', 'CSS3'],
    color: '#facc15',
    icon: '🍕',
    live: '#',
    code: '#',
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <p className="section-label">My Work</p>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="divider" />
          <p className="section-sub">A collection of projects that showcase my skills and passion for building great products.</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((proj, i) => (
            <div className="project-card card animate-on-scroll" key={i} style={{animationDelay:`${i*0.1}s`}}>
              <div className="project-header" style={{'--pcolor': proj.color}}>
                <span className="project-icon">{proj.icon}</span>
                <div className="project-links">
                  <a href={proj.live} className="proj-link" title="Live Demo" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                  <a href={proj.code} className="proj-link" title="Source Code" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  </a>
                </div>
              </div>
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-tags">
                {proj.tags.map((tag, ti) => (
                  <span className="project-tag" key={ti} style={{'--tc': proj.color}}>{tag}</span>
                ))}
              </div>
              <div className="project-bar" style={{'--pcolor': proj.color}} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
