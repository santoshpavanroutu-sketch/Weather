import React from 'react';
import './Skills.css';

const SKILLS = [
  { category: 'Frontend', icon: '🎨', color: '#64b4ff', items: [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 88 },
    { name: 'HTML5 / CSS3', level: 92 },
    { name: 'TypeScript', level: 75 },
  ]},
  { category: 'Backend', icon: '⚙️', color: '#a78bfa', items: [
    { name: 'Node.js', level: 82 },
    { name: 'Python', level: 78 },
    { name: 'Express.js', level: 80 },
    { name: 'REST APIs', level: 85 },
  ]},
  { category: 'Database & Cloud', icon: '🗄️', color: '#34d399', items: [
    { name: 'MongoDB', level: 78 },
    { name: 'MySQL', level: 75 },
    { name: 'Firebase', level: 72 },
    { name: 'Git / GitHub', level: 90 },
  ]},
];

const TOOLS = [
  'VS Code', 'Figma', 'Postman', 'Docker', 'Linux', 'Webpack', 'Vite', 'Tailwind'
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Skills & <span>Expertise</span></h2>
          <div className="divider" />
        </div>

        <div className="skills-grid">
          {SKILLS.map((group, gi) => (
            <div className="skill-group card animate-on-scroll" key={gi} style={{animationDelay: `${gi * 0.15}s`}}>
              <div className="skill-group-header">
                <span className="skill-icon">{group.icon}</span>
                <h3 className="skill-category">{group.category}</h3>
              </div>
              <div className="skill-items">
                {group.items.map((skill, si) => (
                  <div className="skill-item" key={si}>
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct" style={{color: group.color}}>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{
                          '--width': `${skill.level}%`,
                          '--color': group.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="tools-section animate-on-scroll">
          <h3 className="tools-title">Tools & Technologies</h3>
          <div className="tools-grid">
            {TOOLS.map((tool, i) => (
              <div className="tool-chip" key={i} style={{animationDelay: `${i * 0.05}s`}}>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
