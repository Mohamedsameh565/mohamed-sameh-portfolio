import SectionTitle from '../SectionTitle/SectionTitle.jsx';
import { skills } from '../../data/portfolio.js';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle subtitle="The stack I actually build with, project after project.">
          My Skills
        </SectionTitle>
        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`${styles.tile} reveal`}
              style={{ '--reveal-delay': `${(index % 7) * 0.07}s`, '--skill': skill.color }}
            >
              <span className={styles.mark} aria-hidden="true">
                {skill.mark}
              </span>
              <span className={styles.name}>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
