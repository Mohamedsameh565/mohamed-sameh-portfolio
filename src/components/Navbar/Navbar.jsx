import { useEffect, useState } from 'react';
import { navLinks, socials } from '../../data/portfolio.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <nav className={styles.pill} aria-label="Main navigation">
          <a href="#home" className={styles.logo} aria-label="Mohamed Sameh — home">
            <span className={styles.logoMark}>MS</span>
            <span className={styles.logoText}>Mohamed Sameh</span>
          </a>

          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <span className={styles.lang} aria-label="Language: English">
              EN
            </span>
            <button
              type="button"
              className={styles.burger}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className={open ? styles.burgerOpen : ''} />
              <span className={open ? styles.burgerOpen : ''} />
              <span className={open ? styles.burgerOpen : ''} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Menu">
          <ul className={styles.overlayLinks}>
            {navLinks.map((link, index) => (
              <li key={link.href} style={{ animationDelay: `${index * 0.07}s` }}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ animationDelay: `${navLinks.length * 0.07}s` }}>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
          <div className={styles.overlaySocials}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                {social.short}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
