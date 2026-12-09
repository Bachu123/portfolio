import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import AgentGraph from '@/components/AgentGraph';
import { profile } from '@/data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
};

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero() {
  return (
    <section id="top" className="relative pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="section-container relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 py-1 pl-2 pr-3.5 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Open to work</span>
          </motion.div>

          <motion.div variants={item} className="-mt-4 mb-8 flex flex-wrap gap-1.5">
            {profile.openTo.map((r) => (
              <span key={r} className="rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-foreground/80 backdrop-blur">
                {r}
              </span>
            ))}
          </motion.div>

          <motion.p variants={item} className="mono-label mb-4">
            {profile.role} &mdash; {profile.location}
          </motion.p>

          <motion.h1 variants={item} className="font-heading text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]">
            {profile.firstName}
            <br />
            <span className="text-muted-foreground/60">{profile.lastName}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I build <span className="text-foreground">production agentic AI systems</span>: multi-agent orchestration, tool use, RAG and agent memory, and human-in-the-loop learning loops. My agentic reporting work replaced manual reports and saved{' '}
            <span className="text-foreground">~$500K</span>.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5"
            >
              View work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/30"
            >
              Resume
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="ml-1 flex gap-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease }}>
          <AgentGraph />
        </motion.div>
      </div>
    </section>
  );
}
