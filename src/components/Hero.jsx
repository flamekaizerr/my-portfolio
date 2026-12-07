import React from 'react';
import { ArrowDownRight, Github, Mail } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-badge">
        <span className="status-dot" aria-hidden="true" />
        <span>Open to Software Engineering &amp; Applied ML roles</span>
      </div>
      <h1 className="hero-title">Khalid Khan</h1>
      <p className="hero-subtitle">Full-Stack &amp; ML Engineer</p>
      <p className="hero-description">
        M.Tech Computer Science graduate building production web applications with FastAPI,
        React, and modern NLP models. Every project below is deployed live with clean API
        architecture and source on GitHub.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">
          Selected Projects <ArrowDownRight size={16} />
        </a>
        <a href="mailto:kkhalidkhan23@gmail.com" className="btn btn-secondary">
          <Mail size={15} /> Email Me
        </a>
        <a
          href="https://github.com/flamekaizerr"
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          <Github size={15} /> GitHub
        </a>
      </div>
    </section>
  );
};

export default Hero;
