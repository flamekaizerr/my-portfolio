import React from 'react';
import './Skills.css';

const skills = [
  { category: "Frontend", items: ["React", "Vite", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS"] },
  { category: "Backend", items: ["Python", "FastAPI", "Node.js", "Express", "REST APIs"] },
  { category: "ML & NLP", items: ["LangGraph", "RAG", "Hugging Face", "PyTorch", "Scikit-Learn"] },
  { category: "Infrastructure", items: ["Git / GitHub", "Docker", "SQLite / SQLAlchemy", "Azure", "Vercel"] }
];

const Skills = () => {
  return (
    <section id="skills">
      <div className="section-header">
        <h2 className="section-title">Technical Stack</h2>
      </div>
      <div className="skills-grid">
        {skills.map((group, index) => (
          <div key={index} className="skill-card">
            <h3>{group.category}</h3>
            <div className="skill-tags">
              {group.items.map((item, i) => (
                <span key={i} className="skill-tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
