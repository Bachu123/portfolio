import { forwardRef, useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Dumbbell,
  FileBarChart2,
  Github,
  Lock,
  Moon,
  Plus,
  Radio,
  Receipt,
  ScanFace,
  Tags,
  X,
  type LucideIcon,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { cn } from '@/lib/utils';
import { projects, profile, type Project, type ProjectCategory } from '@/data/profile';

const filters: ('All' | ProjectCategory)[] = ['All', 'Agentic AI', 'ML & Research', 'Full-stack'];

const icons: Record<string, LucideIcon> = {
  Genie: Bot,
  'Agentic Reporting': FileBarChart2,
  'Annotation Agent': Tags,
  Observatory: Radio,
  'Receipt Understanding with DPO': Receipt,
  'HAV-DF': ScanFace,
  'Gym-Ro': Dumbbell,
  Hush: Moon,
};

const isProprietary = (p: Project) => p.kicker.includes('Centific');
const num = (p: Project) => String(projects.indexOf(p) + 1).padStart(2, '0');

/* ------------------------------------------------------------------ */
/* Front of the box: a compact card that tilts toward the cursor.     */
/* ------------------------------------------------------------------ */

const TiltCard = forwardRef<HTMLDivElement, { p: Project; onOpen: () => void }>(function TiltCard({ p, onOpen }, ref) {
  const reduce = useReducedMotion();
  const Icon = icons[p.title] ?? Bot;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [9, -9]), { stiffness: 220, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-11, 11]), { stiffness: 220, damping: 18 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(255,255,255,0.55), transparent 45%)`;

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
    >
      <motion.div layoutId={`box-${p.title}`} className="h-full rounded-2xl">
        <motion.button
          type="button"
          onClick={onOpen}
          onPointerMove={move}
          onPointerLeave={leave}
          aria-label={`Open ${p.title}`}
          style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
          className="group relative flex h-full min-h-[232px] w-full flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-[box-shadow,border-color] duration-300 hover:border-foreground/15 hover:shadow-[0_2px_4px_rgba(0,0,0,0.04),0_30px_60px_-24px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          {/* glare */}
          <motion.span
            aria-hidden
            style={{ backgroundImage: glare }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
          />
          {/* box edge: a layer behind the face gives the card thickness */}
          <span
            aria-hidden
            style={{ transform: 'translateZ(-14px)' }}
            className="pointer-events-none absolute inset-x-3 -bottom-2 top-3 rounded-2xl border border-border bg-secondary"
          />

          <div className="flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-to-b from-card to-secondary shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
              <Icon className="h-5 w-5 text-foreground" strokeWidth={1.6} />
            </span>
            <span className="font-mono text-[11px] text-muted-foreground/70">
              {num(p)}/{String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-5" style={{ transform: 'translateZ(28px)' }}>
            <p className="mono-label !text-[10px]">{p.kicker}</p>
            <h3 className="mt-1.5 text-[17px] font-semibold leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{p.description}</p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-4" style={{ transform: 'translateZ(20px)' }}>
            {p.badge ? (
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">{p.badge}</span>
            ) : (
              <span className="truncate font-mono text-[10px] text-muted-foreground">{p.stack.slice(0, 3).join(' · ')}</span>
            )}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 group-hover:rotate-90 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
              <Plus className="h-4 w-4" />
            </span>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
});

/* ------------------------------------------------------------------ */
/* Inside the box: the expanded detail panel.                         */
/* ------------------------------------------------------------------ */

function OpenBox({ p, onClose }: { p: Project; onClose: () => void }) {
  const Icon = icons[p.title] ?? Bot;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/70 backdrop-blur-md"
      />

      <motion.div
        layoutId={`box-${p.title}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card shadow-[0_40px_120px_-30px_rgba(0,0,0,0.35)]"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="max-h-[88vh] overflow-y-auto"
        >
          {/* lid */}
          <div className="relative border-b border-border bg-gradient-to-b from-secondary/80 to-card px-6 pb-6 pt-6 sm:px-8">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mono-label mt-5">
              {num(p)} &mdash; {p.kicker}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <h3 id="project-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {p.title}
              </h3>
              {p.badge && (
                <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">{p.badge}</span>
              )}
            </div>
          </div>

          {/* contents */}
          <div className="space-y-7 px-6 py-7 sm:px-8">
            <p className="text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>

            <div>
              <p className="mono-label hairline mb-3">Highlights</p>
              <ul className="space-y-2.5">
                {p.points.map((pt, i) => (
                  <li key={pt} className="flex gap-3 font-mono text-[13px] leading-relaxed text-foreground/85">
                    <span className="text-muted-foreground/60">{String(i + 1).padStart(2, '0')}</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono-label hairline mb-3">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
              {p.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
                >
                  {l.label === 'Code' && <Github className="h-4 w-4" />}
                  {l.label === 'Code' ? 'View code' : `Read on ${l.label}`}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
              {!p.links?.length && isProprietary(p) && (
                <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4" />
                  Proprietary work system.{' '}
                  <a href="#contact" onClick={onClose} className="text-foreground underline-offset-4 hover:underline">
                    Ask me about it
                  </a>
                </span>
              )}
              {!p.links?.length && !isProprietary(p) && <span className="text-sm text-muted-foreground">Work in progress.</span>}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const shown = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          tag="Portfolio"
          title="My"
          muted="projects."
          description="Production agentic systems from work, plus research and side projects. Open any box for the details."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full border px-4 py-1.5 font-mono text-xs transition-colors',
                filter === f
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
              )}
            >
              {f}
              <span className="ml-1.5 opacity-60">
                {f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length}
              </span>
            </button>
          ))}
        </div>

        <LayoutGroup>
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <TiltCard key={p.title} p={p} onOpen={() => setOpen(p)} />
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>{open && <OpenBox key={open.title} p={open} onClose={close} />}</AnimatePresence>
        </LayoutGroup>

        <div className="mt-10 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-4 w-4" />
            more on github.com/{profile.githubHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
