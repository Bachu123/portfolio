import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import AgentGraph from '@/components/AgentGraph';
import SectionHeading from '@/components/SectionHeading';
import { about, metrics } from '@/data/profile';

function CountUp({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return <span ref={ref}>{n}</span>;
}

function Stat({ m, i }: { m: (typeof metrics)[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="panel panel-hover flex flex-col justify-between p-6"
    >
      <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]">
        <span className="text-[hsl(var(--orange))]">&#10043;</span>
        {m.label}
      </p>
      <div className="mt-8">
        <div className="display text-[clamp(3rem,5vw,4.25rem)]">
          {m.prefix && <span className="text-foreground/35">{m.prefix}</span>}
          <CountUp to={m.value} />
          {m.suffix && <span className="text-[hsl(var(--orange))]">{m.suffix}</span>}
        </div>
        <p className="mt-3 text-[13px] leading-snug text-muted-foreground">{m.detail}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag="Better AI in production" title="My impact through" muted="agentic AI." />

        {/* stats around the live graph */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <div className="grid gap-4 lg:col-span-3">
            <Stat m={metrics[0]} i={0} />
            <Stat m={metrics[1]} i={1} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-2 md:row-start-1 lg:col-span-6 lg:col-start-4"
          >
            <AgentGraph />
          </motion.div>
          <div className="grid gap-4 lg:col-span-3">
            <Stat m={metrics[2]} i={2} />
            <Stat m={metrics[3]} i={3} />
          </div>
        </div>

        {/* story */}
        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em] lg:col-span-7"
          >
            {lead}
          </motion.p>

          <div className="space-y-8 lg:col-span-5">
            {rest.map((p) => (
              <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <ul className="border-t border-border">
              {about.focus.map((f, i) => (
                <li key={f.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-border py-4">
                  <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide">{f.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
