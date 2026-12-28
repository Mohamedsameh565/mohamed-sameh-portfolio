import { useEffect, useState } from 'react';
import Cursor from './components/Cursor/Cursor.jsx';
import Loader from './components/Loader/Loader.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Statement from './components/Statement/Statement.jsx';
import Skills from './components/Skills/Skills.jsx';
import Services from './components/Services/Services.jsx';
import Projects from './components/Projects/Projects.jsx';
import Training from './components/Training/Training.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leaveTimer = setTimeout(() => setLeaving(true), reduced ? 150 : 1850);
    const doneTimer = setTimeout(() => setLoading(false), reduced ? 250 : 2450);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  useReveal([loading]);

  return (
    <>
      <Cursor />
      {loading && <Loader leaving={leaving} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Statement />
        <Skills />
        <Services />
        <Projects />
        <Training />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
