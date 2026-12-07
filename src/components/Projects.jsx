import React, { useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';
import { moreProjects } from '../data/moreProjects';
import './Projects.css';

const featuredProjects = [
  {
    title: "AI Resume Analyzer",
    description: "Full-stack resume screening platform powered by a LangGraph stateful agent and RAG Q&A. Compares resumes against job descriptions, detects skill gaps, scores fit across multiple dimensions, and delivers actionable recruiter-style feedback.",
    tags: ["React", "FastAPI", "LangGraph", "RAG", "Hugging Face", "SQLite"],
    image: "/previews/resume-analyzer.png",
    domain: "ai-resume-analyzer-three-eosin.vercel.app",
    liveLink: "https://ai-resume-analyzer-three-eosin.vercel.app",
    githubLink: "https://github.com/flamekaizerr/ai-resume-analyzer"
  },
  {
    title: "AI Sentiment Analyzer",
    description: "Production NLP application featuring real-time Sentiment Analysis, Emotion Detection, and Named Entity Recognition powered by 3 Hugging Face Transformer models, a FastAPI backend, and a React frontend containerized with Docker.",
    tags: ["React", "FastAPI", "Hugging Face", "Transformers", "Docker", "SQLite"],
    image: "/previews/sentiment-analyzer.png",
    domain: "ai-sentiment-analyzer-tau.vercel.app",
    liveLink: "https://ai-sentiment-analyzer-tau.vercel.app/",
    githubLink: "https://github.com/flamekaizerr/ai-sentiment-analyzer"
  },
  {
    title: "AI Meeting Audio Summarizer",
    description: "Upload meeting audio to generate fast transcripts with Groq Whisper, summarize discussions, and extract action items using Groq LLM on an Azure-hosted FastAPI + SQLite backend with a responsive React dashboard.",
    tags: ["React", "FastAPI", "Groq Whisper", "Groq LLM", "SQLite", "Azure"],
    image: "/previews/meeting-summarizer.png",
    domain: "ai-meeting-summarizer-blush.vercel.app",
    liveLink: "https://ai-meeting-summarizer-blush.vercel.app",
    githubLink: "https://github.com/flamekaizerr/ai-meeting-summarizer"
  },
  {
    title: "Taskflow",
    description: "Full-stack task and project management app where teams share a board to track projects and tickets. Features role-based access for admins and members, JWT authentication, and a FastAPI + SQLite backend.",
    tags: ["React", "FastAPI", "SQLAlchemy", "SQLite", "JWT", "Vercel"],
    image: "/previews/taskflow.png",
    domain: "taskflow-three-murex.vercel.app",
    liveLink: "https://taskflow-three-murex.vercel.app",
    githubLink: "https://github.com/flamekaizerr/taskflow"
  }
];

const Projects = () => {
  const [showAllMoreProjects, setShowAllMoreProjects] = useState(false);
  const visibleMoreProjects = showAllMoreProjects ? moreProjects : moreProjects.slice(0, 6);

  return (
    <section id="projects">
      <div className="section-header">
        <h2 className="section-title">Selected Projects</h2>
        <span className="section-meta">{featuredProjects.length} deployed</span>
      </div>

      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <article key={index} className="project-card">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="project-preview"
              aria-label={`Open ${project.title} live demo`}
            >
              <div className="preview-browser">
                <div className="preview-bar" aria-hidden="true">
                  <span className="preview-dot" />
                  <span className="preview-dot" />
                  <span className="preview-dot" />
                  <span className="preview-url">{project.domain}</span>
                </div>
                <div className="preview-img-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} application interface`}
                    className="preview-img"
                    loading={index < 2 ? 'eager' : 'lazy'}
                  />
                </div>
              </div>
            </a>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="ptag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary plink-btn"
                >
                  Live Demo <ExternalLink size={14} />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary plink-btn"
                >
                  Source <Github size={14} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {moreProjects.length > 0 && (
        <>
          <div className="more-work-header">
            <h3 className="more-work-title">More Repositories</h3>
            <span className="section-meta">{moreProjects.length} total</span>
          </div>
          <div className="more-grid">
            {visibleMoreProjects.map((project, index) => (
              <div key={index} className="more-card">
                <div className="more-card-header">
                  <h4>{project.title}</h4>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <Github size={16} />
                  </a>
                </div>
                <div className="project-tags" style={{ marginBottom: 0 }}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className="ptag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {moreProjects.length > 6 && (
            <div className="show-more-wrapper">
              <button
                type="button"
                onClick={() => setShowAllMoreProjects(!showAllMoreProjects)}
                className="btn btn-secondary"
              >
                {showAllMoreProjects ? (
                  <>Show Less <ChevronUp size={15} /></>
                ) : (
                  <>Show All {moreProjects.length} Projects <ChevronDown size={15} /></>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;
