import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Starfield } from './components/Starfield';
import { SectionRocket } from './components/SectionRocket';
import { StackStrip } from './components/StackStrip';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { NAV_ITEMS } from './data/profile';
import type { SectionId } from './types/portfolio';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

const PENDING_SECTIONS = NAV_ITEMS.filter(
  (item) =>
    item.id !== 'inicio' &&
    item.id !== 'sobre-mi' &&
    item.id !== 'proyectos' &&
    item.id !== 'formacion' &&
    item.id !== 'contacto'
);

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen bg-cosmic-950 text-starlight">
        <Starfield />
        <Navbar activeSection={activeSection} />
        <SectionRocket/>

        <main className="relative z-20 pt-16">
          <Hero />
          <StackStrip />
          <About />
          <Projects/>
          <Education/>
          <Contact/>

          {PENDING_SECTIONS.map((item, index) => (
            <section
              key={item.id}
              id={item.id}
              className={`flex min-h-[70vh] items-center px-5 py-20 sm:px-8 ${
                index % 2 === 0 ? 'bg-cosmic-900/50' : ''
              }`}
            >
              <div className="mx-auto w-full max-w-6xl">
                <p className="font-mono text-xs text-ice/70">
                  {item.code} // {item.label.toUpperCase()}
                </p>
                <h2 className="mt-2 text-3xl font-semibold">{item.label}</h2>
              </div>
            </section>
          ))}
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;