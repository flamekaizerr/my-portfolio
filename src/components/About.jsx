import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about">
      <div className="section-header">
        <h2 className="section-title">About</h2>
      </div>
      <div className="about-content">
        <p>
          I hold an <strong>M.Tech in Computer Science</strong> with a focus on algorithms,
          data structures, and software engineering. During my postgraduate work, I focused on
          turning machine learning and NLP models into dependable, everyday web tools—combining{' '}
          <strong>React</strong> frontends, <strong>FastAPI</strong> backends, and{' '}
          <strong>Hugging Face</strong> and <strong>LangGraph</strong> workflows.
        </p>
        <p>
          Every project I build ships with a live deployment, clean API design, and reproducible
          infrastructure on GitHub. I am looking for Software Engineering or Applied ML roles where
          I can contribute across both backend systems and user-facing product work.
        </p>
      </div>
    </section>
  );
};

export default About;
