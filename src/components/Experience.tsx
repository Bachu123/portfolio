import { Fragment } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import { experience } from '@/data/profile';

// Bold the phrases listed in `strong` inside a sentence.
function Emphasis({ text, strong = [] }: { text: string; strong?: string[] }) {
  if (!strong.length) return <>{text}</>;
  const escaped = strong.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'g'));
  return (
    <>
      {parts.map((part, i) =>
        strong.includes(part) ? (
          <span key={i} className="font-semibold text-foreground">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag="Career journey" title="Purpose-driven AI" muted="for real teams." description="Two-plus years shipping AI systems at Centific, from AIOps to leading agentic systems into production." />

        <div className="hairline mb-12 flex items-baseline justify-between">
          <span className="mono-label">Experience log</span>
          <span className="font-mono text-[11px] text-muted-foreground">{experience.length} entries</span>
        </div>

        <ol className="relative">
          {/* dashed spine */}
          <span aria-hidden className="absolute bottom-6 left-[5px] top-2 border-l border-dashed border-foreground/20" />

          {experience.map((role, i) => (
            <motion.li
              key={role.title + role.period}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative pb-16 pl-10 last:pb-0 sm:pl-12"
            >
              <span
                aria-hidden
                className={
                  'absolute left-0 top-[5px] h-[11px] w-[11px] rounded-full ring-4 ring-background transition-transform duration-300 group-hover:scale-125 ' +
                  (i === 0 ? 'bg-accent' : 'bg-muted-foreground/50')
                }
              />

              <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_15rem]">
                <div className="font-mono">
                  <p className="text-xs text-muted-foreground">{role.period}</p>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">{role.title}</h3>
                  <p className="mt-1 text-[13px] text-accent">
                    {role.company} <span className="text-muted-foreground">&middot; {role.location}</span>
                  </p>

                  <ul className="mt-5 max-w-3xl space-y-2.5">
                    {role.highlights.map((h) => (
                      <li key={h.text.slice(0, 32)} className="flex gap-3 text-[13px] leading-[1.75] text-muted-foreground">
                        <span className="select-none text-muted-foreground/50">&mdash;</span>
                        <span>
                          <Emphasis text={h.text} strong={h.strong} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap content-start gap-1.5 lg:justify-end lg:pt-7">
                  {role.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
