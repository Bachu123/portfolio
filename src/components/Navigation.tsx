import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { experience, profile, projects } from '@/data/profile';

const navItems = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'experience', count: experience.length },
  { label: 'Projects', id: 'projects', count: projects.length },
  { label: 'Stack', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function Navigation() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      setSolid(window.scrollY > (hero ? hero.offsetHeight - 72 : 600));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          solid ? 'border-b border-border bg-background/85 text-foreground backdrop-blur-xl' : 'text-white'
        )}
      >
        <nav className="section-container flex h-16 items-center justify-between sm:h-[72px]">
          <button onClick={() => go('top')} className="text-[17px] font-semibold tracking-tight">
            {profile.firstName}
            <sup className="ml-0.5 text-[10px]">&reg;</sup>
          </button>

          <div className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  'text-[13px] underline-offset-[6px] transition-opacity hover:opacity-100',
                  active === item.id ? 'underline decoration-1 opacity-100' : 'opacity-80 hover:underline'
                )}
              >
                {item.label}
                {item.count !== undefined && <span className="ml-1 text-[10px] opacity-60">({pad(item.count)})</span>}
              </button>
            ))}
          </div>

          <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="group flex h-10 w-10 flex-col items-end justify-center gap-[7px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--orange))] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent">
            <span className="h-[1.5px] w-8 bg-current transition-all group-hover:w-6" />
            <span className="h-[1.5px] w-8 bg-current" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.25rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.25rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.25rem)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="dark fixed inset-0 z-[70] flex flex-col bg-[#0d0d0d] text-foreground"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="section-container flex h-16 w-full items-center justify-between sm:h-[72px]">
              <span className="text-[17px] font-semibold tracking-tight">
                {profile.firstName}
                <sup className="ml-0.5 text-[10px]">&reg;</sup>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-foreground/40">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="section-container flex w-full flex-1 flex-col justify-center">
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.05, duration: 0.5 } }}
                    className="border-b border-border"
                  >
                    <button onClick={() => go(item.id)} className="group flex w-full items-baseline gap-5 py-3 text-left sm:py-4">
                      <span className="font-mono text-xs text-muted-foreground">{pad(i + 1)}</span>
                      <span className="display text-[clamp(2.2rem,7vw,5rem)] transition-colors group-hover:text-[hsl(var(--orange))]">{item.label}</span>
                      {item.count !== undefined && <span className="font-mono text-xs text-muted-foreground">({pad(item.count)})</span>}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="section-container flex w-full flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted-foreground">
              <a href={`mailto:${profile.email}`} className="hover:text-foreground">
                {profile.email}
              </a>
              <div className="flex gap-6">
                {[
                  ['LinkedIn', profile.linkedin],
                  ['GitHub', profile.github],
                  ['Resume', profile.resume],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
