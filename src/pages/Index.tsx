import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Metrics from '@/components/Metrics';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Terminal from '@/components/Terminal';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import { profile } from '@/data/profile';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Projects />
        <Terminal />
        <Skills />
        <Education />
        <Contact />
      </main>

      <footer className="border-t border-border py-8">
        <div className="section-container flex flex-col items-center justify-between gap-3 font-mono text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            built with React, TypeScript &amp; Tailwind <span className="text-primary">&middot;</span>{' '}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              github
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
