import styles from './Loader.module.css';

export default function Loader({ leaving }) {
  return (
    <div className={`${styles.loader} ${leaving ? styles.leaving : ''}`} aria-hidden="true">
      <div className={styles.mark}>
        <svg viewBox="0 0 100 100" className={styles.ringSvg}>
          <circle cx="50" cy="50" r="44" className={styles.ringCircle} />
        </svg>
        <span className={styles.monogram}>MS</span>
      </div>
      <p className={styles.name}>
        {'MOHAMED SAMEH'.split('').map((letter, index) => (
          <span key={index} style={{ animationDelay: `${0.35 + index * 0.05}s` }}>
            {letter === ' ' ? ' ' : letter}
          </span>
        ))}
      </p>
      <p className={styles.role}>FRONT-END DEVELOPER</p>
      <div className={styles.bar}>
        <span />
      </div>
    </div>
  );
}
