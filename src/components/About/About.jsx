import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import { aboutCards } from '../../data/portfolio.js';
import portrait from '../../assets/portrait.jpg';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle>About Me</SectionTitle>
        <div className={styles.grid}>
          <div className={`${styles.copy} reveal`}>
            <p>
              I am a front-end developer focused on <strong>React</strong>. I build complete
              sites on my own — a motorcycle store, a property catalogue, a football kit
              store concept, a restaurant site — and I would rather show the work live than
              describe it.
            </p>
            <p>
              My way of working is simple: every component in its own file, with its own CSS
              Module, so nothing leaks between pieces. I have been a Front-End Trainee at{' '}
              <strong>CODEiFY</strong> since July 2026, where I built MOTOHUB as my React
              course final and presented it to the group.
            </p>
            <p>
              Right now I am looking for a <strong>junior front-end role</strong> or{' '}
              <strong>freelance work</strong> — landing pages, stores, catalogues and
              interfaces that need to feel finished.
            </p>
          </div>
          <div className={`${styles.photoWrap} reveal`} style={{ '--reveal-delay': '0.12s' }}>
            <img src={portrait} alt="Mohamed Sameh" className={styles.photo} loading="lazy" />
          </div>
        </div>

        <div className={styles.cards}>
          {aboutCards.map((card, index) => (
            <article
              key={card.title}
              className={`${styles.card} reveal`}
              style={{ '--reveal-delay': `${index * 0.09}s` }}
            >
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
