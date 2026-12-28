import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import { contactCards } from '../../data/portfolio.js';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <SectionTitle subtitle="A project, or a role to fill? My inbox is open — pick whichever way suits you.">
          Let’s Work Together
        </SectionTitle>

        <div className={styles.grid}>
          {contactCards.map((card, index) => (
            <a
              key={card.label}
              href={card.href}
              {...(card.href.startsWith('http')
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
              className={`${styles.card} reveal`}
              style={{ '--reveal-delay': `${(index % 2) * 0.1}s` }}
            >
              <span className={styles.icon} aria-hidden="true">
                {card.icon}
              </span>
              <span className={styles.text}>
                <strong>{card.label}</strong>
                <span>{card.value}</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>

        <div className={`${styles.ctaWrap} reveal`}>
          <a href="mailto:mohamed656sameh@gmail.com" className={styles.cta}>
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
