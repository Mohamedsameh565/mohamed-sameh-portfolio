import styles from './SectionTitle.module.css';

export default function SectionTitle({ children, subtitle }) {
  return (
    <div className={`${styles.wrap} reveal`}>
      <h2 className={styles.title}>{children}</h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </div>
  );
}
