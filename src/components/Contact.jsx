import React from 'react';
import { Github, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact">
      <div className="section-header">
        <h2 className="section-title">Contact</h2>
      </div>
      <div className="contact-card">
        <div className="contact-copy">
          <h3>Let&apos;s talk about a role or project</h3>
          <p>
            Reach out directly at <strong>kkhalidkhan23@gmail.com</strong> or browse my code on GitHub.
          </p>
        </div>
        <div className="contact-actions">
          <a href="mailto:kkhalidkhan23@gmail.com" className="btn btn-primary">
            <Mail size={15} /> Send Email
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
      </div>
    </section>
  );
};

export default Contact;
