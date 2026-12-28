import { navLinks, socials } from '../../data/portfolio.js';
import styles from './Footer.module.css';

const builds = ['React sites', 'Store interfaces', 'Catalogues', 'Landing pages'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className={`${styles.statement} reveal`}>
          LET’S BUILD SOMETHING
          <span>THAT MATTERS.</span>
        </h2>
        <p className={`${styles.blurb} reveal`}>
          Front-end interfaces with React — built component by component, shipped live, and
          open to a junior role or freelance work.
        </p>

        <div className={styles.columns}>
          <div>
            <h3>Navigate</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>What I build</h3>
            <ul>
              {builds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Find me</h3>
            <div className={styles.socials}>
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
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Mohamed Sameh</span>
          <span>Designed &amp; built with React and Vite</span>
        </div>
      </div>
    </footer>
  );
}
