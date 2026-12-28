import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import { projects } from '../../data/portfolio.js';
import styles from './Projects.module.css';

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} project details`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>
        <img src={project.cover} alt={project.coverAlt} className={styles.modalCover} />
        <div className={styles.modalBody}>
          <p className={styles.tagline}>{project.tagline}</p>
          <h3 className={styles.modalTitle}>{project.name}</h3>
          <p className={styles.description}>{project.description}</p>
          <ul className={styles.features}>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className={styles.chips}>
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className={styles.modalActions}>
            <a href={project.live} target="_blank" rel="noreferrer" className={styles.liveBtn}>
              Live Preview ↗
            </a>
            <a href={project.github} target="_blank" rel="noreferrer" className={styles.codeBtn}>
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects">
      <div className="container">
        <SectionTitle subtitle="Three live projects. The cover is the real homepage — open one and look inside.">
          My Projects
        </SectionTitle>

        <div className={styles.list}>
          {projects.map((project) => (
            <article key={project.id} className={`${styles.card} reveal`}>
              <button
                type="button"
                className={styles.coverBtn}
                onClick={() => setSelected(project)}
                aria-label={`Open ${project.name} details`}
              >
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  className={styles.cover}
                  loading="lazy"
                />
                <span className={styles.coverHint}>View project</span>
              </button>
              <div className={styles.body}>
                <p className={styles.tagline}>{project.tagline}</p>
                <h3 className={styles.title}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.chips}>
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.readMore}
                    onClick={() => setSelected(project)}
                  >
                    Read More
                  </button>
                  <a href={project.live} target="_blank" rel="noreferrer" className={styles.liveLink}>
                    Live Preview ↗
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.liveLink}
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
