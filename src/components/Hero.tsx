import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import AgentGraph from '@/components/AgentGraph';
import { profile } from '@/data/profile';

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid noise-fade opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="section-container relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Open to AI engineering roles
          </motion.div>

          <motion.h1 variants={item} className="font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-heading text-2xl text-foreground/90 sm:text-3xl">
            {profile.role}. {profile.tagline.replace('I build ', 'Building ')}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Multi-agent orchestration, tool use, RAG and agent memory, and human-in-the-loop learning loops, shipped to production. My agentic reporting work replaced manual report writing and saved <span className="text-foreground">~$500K</span>.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={profile.resume}
              download="Mubashir_Buhari_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-5 py-3 text-sm font-medium transition-colors hover:border-primary/40"
            >
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <AgentGraph />
        </motion.div>
      </div>
    </section>
  );
}
