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
      <div className="project-meta">
        <span className="entry-meta mono">{project.category}</span>
        <span className="project-context">{project.context}</span>
      </div>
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
  const layout = useRef(null);
  const content = useRef(null);
  const progressLabel = useRef(null);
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
      const scrollTop = isPanelScrolling ? panel.scrollTop : window.scrollY;
      const scrollRange = isPanelScrolling
        ? panel.scrollHeight - panel.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? Math.min(1, Math.max(0, scrollTop / scrollRange)) : 0;
      layout.current.style.setProperty('--reading-progress', progress);
      progressLabel.current.textContent = `${Math.round(progress * 100).toString().padStart(2, '0')}%`;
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
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    panel.querySelectorAll('.content-section').forEach(section => resizeObserver.observe(section));
    panel.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      panel.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div className="portfolio-layout" ref={layout}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="reading-rail" aria-hidden="true">
        <span className="rail-caption mono">READ</span>
        <div className="rail-track"><span className="rail-position" /></div>
        <span className="rail-value mono" ref={progressLabel}>00%</span>
      </div>
      <header className="identity-panel">
        <div>
          <a className="monogram" href="#introduction" aria-label="Saunak Roy, introduction">sr</a>
          <h1>Saunak Roy</h1>
          <p className="identity-subtitle">Computer Science & Mathematics Student</p>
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
          <a className="contact-email" href="mailto:saunakr769@gmail.com">saunakr769@gmail.com</a>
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
