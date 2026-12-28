import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import { services } from '../../data/portfolio.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <SectionTitle subtitle="Front-end work I can take from first sketch to a live deploy.">
          Services
        </SectionTitle>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`${styles.card} reveal`}
              style={{ '--reveal-delay': `${(index % 3) * 0.1}s`, '--fill': service.fill }}
            >
              <span className={styles.icon} aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
