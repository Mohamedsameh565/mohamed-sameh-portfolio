import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import styles from './Training.module.css';

const entries = [
  {
    period: 'Since July 2026',
    title: 'Front-End Trainee — CODEiFY',
    text: 'React training with six lectures and assignments: props, routing, forms with Formik and Yup, and a final project — MOTOHUB — presented to the group.',
  },
  {
    period: 'Expected 2028',
    title: 'Delta Higher Institute, Mansoura',
    text: 'Studying Management Information Systems and Accounting, building front-end projects alongside the degree.',
  },
];

export default function Training() {
  return (
    <section id="training">
      <div className="container">
        <SectionTitle>Training &amp; Education</SectionTitle>
        <div className={styles.grid}>
          {entries.map((entry, index) => (
            <article
              key={entry.title}
              className={`${styles.card} reveal`}
              style={{ '--reveal-delay': `${index * 0.12}s` }}
            >
              <p className={styles.period}>{entry.period}</p>
              <h3>{entry.title}</h3>
              <p className={styles.text}>{entry.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
