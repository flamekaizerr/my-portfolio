import React from 'react';
import { Github, Mail, Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ theme, onToggleTheme }) => {
  return (
    <header className="navbar">
      <a href="#hero" className="nav-brand">Khalid Khan</a>
      <nav aria-label="Primary">
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Stack</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <div className="nav-actions">
        <a
          href="https://github.com/flamekaizerr"
          target="_blank"
          rel="noreferrer"
          className="icon-btn"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github size={16} />
        </a>
        <a
          href="mailto:kkhalidkhan23@gmail.com"
          className="icon-btn"
          aria-label="Email"
          title="Email"
        >
          <Mail size={16} />
        </a>
        <button
          type="button"
          onClick={onToggleTheme}
          className="theme-toggle"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
