import React, { useEffect, useRef, useState } from 'react';
import { introduction, experiences, selectedProjects, otherProjects, socialLinks } from './content';
import { getPortfolioRedirect } from './navigation.mjs';

const sections = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
];

function Project({ project }) {
  return (
    <article className="project-entry">
      <div className="entry-meta mono">{project.category}</div>
      <h3>
        <a href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a>
      </h3>
      <p>{project.description}</p>
      <ul className="project-tools mono" aria-label="Technologies and methods">
        {project.tools.map(tool => <li key={tool}>{tool}</li>)}
      </ul>
      <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer"
        aria-label={`${project.linkLabel}: ${project.title}`}>
        {project.linkLabel}
      </a>
    </article>
  );
}

function App() {
  const content = useRef(null);
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const redirect = getPortfolioRedirect(new URL(window.location.href));
    if (redirect) window.history.replaceState(null, '', redirect);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });

    const panel = content.current;
    let frame = null;
    const updateSection = () => {
      frame = null;
      const isPanelScrolling = getComputedStyle(panel).overflowY === 'auto';
      const top = isPanelScrolling ? panel.getBoundingClientRect().top : 0;
      const height = isPanelScrolling ? panel.clientHeight : window.innerHeight;
      let current = sections[0].id;
      for (const section of sections) {
        if (document.getElementById(section.id).getBoundingClientRect().top <= top + height * 0.3) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    panel.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      panel.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div className="portfolio-layout">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="identity-panel">
        <div>
          <a className="monogram" href="#introduction" aria-label="Saunak Roy, introduction">sr<span>.</span></a>
          <h1>Saunak Roy<span>.</span></h1>
          <p className="identity-subtitle">Computer Science & Mathematics</p>
          <p className="identity-university">University of Maryland, College Park</p>
          <nav className="section-nav" aria-label="Section navigation">
            {sections.map(section => (
              <a key={section.id} href={`#${section.id}`}
                aria-current={activeSection === section.id ? 'location' : undefined}>
                <span className="nav-line" aria-hidden="true" />
                {section.label}
              </a>
            ))}
          </nav>
        </div>
        <div id="contact" className="identity-contact">
          <a className="contact-email" href="mailto:saunakr@umd.edu">saunakr@umd.edu</a>
          <div className="social-links">
            {socialLinks.map(link => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="content-panel" ref={content} tabIndex="0" aria-label="Introduction, experience, and projects">
        <section id="introduction" className="content-section" aria-labelledby="introduction-title">
          <span id="about" className="anchor-alias" aria-hidden="true" />
          <h2 id="introduction-title">Introduction</h2>
          <p className="introduction-copy">{introduction}</p>
        </section>

        <section id="experience" className="content-section" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="experience-list">
            {experiences.map(experience => (
              <article className="experience-entry" key={experience.organization}>
                <p className="entry-meta mono">{experience.dates}</p>
                <h3>{experience.organization}</h3>
                <p className="experience-role">{experience.role}</p>
                <p className="experience-location">{experience.location}</p>
                <ul className="experience-details">
                  {experience.details.map(detail => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="content-section" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          {selectedProjects.map(project => <Project project={project} key={project.title} />)}
          <div className="other-projects">
            {otherProjects.map(project => (
              <article className="other-project" key={project.title}>
                <p className="entry-meta mono">{project.category}</p>
                <h3><a href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a></h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <footer className="content-footer">© {new Date().getFullYear()} Saunak Roy</footer>
      </main>
    </div>
  );
}

export default App;
