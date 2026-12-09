import { forwardRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { cn } from '@/lib/utils';
import { projects, profile, type Project, type ProjectCategory } from '@/data/profile';

const filters: ('All' | ProjectCategory)[] = ['All', 'Agentic AI', 'ML & Research', 'Full-stack'];

const ProjectCard = forwardRef<HTMLElement, { p: Project }>(function ProjectCard({ p }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'panel panel-hover group relative flex flex-col overflow-hidden p-6',
        p.featured && 'bg-gradient-to-b from-accent/[0.05] to-card'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{p.kicker}</p>
        {p.badge && (
          <span className="shrink-0 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
            {p.badge}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-heading text-xl font-semibold">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

      <ul className="mt-4 space-y-1.5">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2 text-sm text-foreground/85">
            <span className="font-mono text-muted-foreground/60">&mdash;</span>
            {pt}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 pt-6 text-sm">
        {p.links?.length ? (
          p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
            >
              {l.label === 'Code' && <Github className="h-4 w-4" />}
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))
        ) : p.kicker.includes('Centific') && (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5" />
            Proprietary, details on request
          </span>
        )}
      </div>
    </motion.article>
  );
});

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          index="03"
          label="projects"
          title="Systems I've built."
          description="Production agentic systems from work, plus research and side projects. Work systems are proprietary, so they are described rather than linked."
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

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </AnimatePresence>
        </motion.div>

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
