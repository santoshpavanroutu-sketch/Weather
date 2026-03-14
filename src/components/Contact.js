import React, { useState } from 'react';
import './Contact.css';

const CONTACT_ITEMS = [
  { icon: '📧', label: 'Email', value: 'santoshpavanroutu@gmail.com', href: 'mailto:santoshpavanroutu@gmail.com' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/santoshpavan', href: 'https://linkedin.com' },
  { icon: '💻', label: 'GitHub', value: 'github.com/santoshpavan', href: 'https://github.com' },
  { icon: '📍', label: 'Location', value: 'India', href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <div className="divider" />
          <p className="section-sub">Have a project in mind or just want to say hi? My inbox is always open!</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info animate-on-scroll">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-desc">
              I'm always excited to connect with fellow developers, potential employers, 
              and anyone working on interesting projects. Let's build something great together!
            </p>
            <div className="contact-items">
              {CONTACT_ITEMS.map((item, i) => (
                <div className="contact-item" key={i}>
                  <span className="c-icon">{item.icon}</span>
                  <div>
                    <span className="c-label">{item.label}</span>
                    {item.href
                      ? <a href={item.href} className="c-value" target="_blank" rel="noreferrer">{item.value}</a>
                      : <span className="c-value">{item.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-availability">
              <div className="avail-dot" />
              <span>Available for freelance & full-time roles</span>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form card animate-on-scroll" onSubmit={handleSubmit}>
            {sent && (
              <div className="form-success">
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  placeholder="John Doe" required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="john@example.com" required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                name="subject" value={form.subject} onChange={handleChange}
                placeholder="Project Collaboration" required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows="6" placeholder="Tell me about your project..." required
              />
            </div>
            <button type="submit" className="btn btn-primary send-btn">
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
