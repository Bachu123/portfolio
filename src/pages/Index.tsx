import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Terminal from '@/components/Terminal';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import { profile } from '@/data/profile';

const links = [
  ['LinkedIn', profile.linkedin],
  ['GitHub', profile.github],
  ['Resume', profile.resume],
  ['Email', `mailto:${profile.email}`],
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Terminal />
        <Skills />
        <Education />
        <Contact />
      </main>

      <footer className="dark relative overflow-hidden bg-[#0d0d0d] text-foreground">
        <div className="section-container pb-8 pt-16">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <p className="max-w-sm text-[13px] font-medium uppercase leading-snug text-muted-foreground">
              {profile.role} building production agentic AI. Open to AI / ML Engineer, Data Scientist and FDE roles.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') || href.startsWith('/') ? '_blank' : undefined} rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[hsl(var(--orange))]">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p aria-hidden className="display mt-16 select-none whitespace-nowrap text-[17.5vw] text-white/[0.07] lg:text-[13.5rem]">
            {profile.firstName}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} {profile.name}
            </p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1.5 hover:text-foreground">
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
