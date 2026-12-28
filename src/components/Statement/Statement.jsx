import { useEffect, useRef, useState } from 'react';
import styles from './Statement.module.css';

const scenes = [
  { kicker: 'SCROLL TO PLAY', lines: ['I DON’T JUST', 'BUILD PAGES.'], accent: 1 },
  { kicker: 'FROM IDEA TO SCREEN', lines: ['I BUILD', 'INTERFACES.'], accent: 1 },
  { kicker: '01', lines: ['INTERFACES'], accent: 0 },
  { kicker: '02', lines: ['REACT APPS'], accent: 0 },
  { kicker: '03', lines: ['COMPONENT', 'SYSTEMS.'], accent: 1 },
];

/** Tall section with a sticky stage; the active scene follows scroll progress. */
export default function Statement() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        setActive(Math.min(scenes.length - 1, Math.floor(progress * scenes.length)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.statement} aria-label="What I build">
      <div className={styles.stage}>
        {scenes.map((scene, index) => (
          <div
            key={scene.kicker + scene.lines.join()}
            className={`${styles.scene} ${index === active ? styles.active : ''}`}
            aria-hidden={index !== active}
          >
            <p className={styles.kicker}>{scene.kicker}</p>
            <h2 className={styles.lines}>
              {scene.lines.map((line, lineIndex) => (
                <span
                  key={line}
                  className={lineIndex === scene.accent ? styles.accent : undefined}
                >
                  {line}
                </span>
              ))}
            </h2>
          </div>
        ))}
        <div className={styles.dots} aria-hidden="true">
          {scenes.map((scene, index) => (
            <span key={scene.kicker} className={index === active ? styles.dotActive : ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
