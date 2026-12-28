import { useEffect, useState } from 'react';
import { roles, socials } from '../../data/portfolio.js';
import portrait from '../../assets/portrait.jpg';
import styles from './Hero.module.css';

function useTypewriter(words) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return undefined;
    }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 75);
      } else {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 38);
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.hi} reveal`}>Hi I am</p>
          <h1 className={`${styles.name} reveal`} style={{ '--reveal-delay': '0.08s' }}>
            Mohamed
            <br />
            Sameh
          </h1>
          <p className={`${styles.role} reveal`} style={{ '--reveal-delay': '0.16s' }}>
            <span aria-hidden="true">
              {typed}
              <span className={styles.caret} />
            </span>
            <span className={styles.srOnly}>React Developer, Front-End Developer, UI Builder</span>
          </p>
          <p className={`${styles.intro} reveal`} style={{ '--reveal-delay': '0.24s' }}>
            I build full React sites — stores, catalogues and interfaces — one component per
            file, styled with CSS Modules and shipped live.
          </p>

          <div className={`${styles.socials} reveal`} style={{ '--reveal-delay': '0.32s' }}>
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

          <div className={`${styles.ctas} reveal`} style={{ '--reveal-delay': '0.4s' }}>
            <a href="#contact" className={styles.primary}>
              Hire Me
            </a>
            <a href="/Mohamed-Sameh-CV.pdf" download="Mohamed-Sameh-CV.pdf" className={styles.secondary}>
              Download CV
            </a>
          </div>
        </div>

        <div className={`${styles.portraitWrap} reveal`} style={{ '--reveal-delay': '0.2s' }}>
          <div className={styles.portraitCard}>
            <img src={portrait} alt="Mohamed Sameh" className={styles.portrait} />
            <div className={styles.badge}>
              <strong>Mohamed Sameh</strong>
              <span>Front-End Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
