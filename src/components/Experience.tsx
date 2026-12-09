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
          <span key={i} className="font-medium text-foreground">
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
        <SectionHeading
          index="02"
          label="experience"
          title="Where I've shipped."
          description="Two-plus years at Centific, from AIOps and application engineering to leading agentic systems into production."
        />

        <ol className="relative space-y-10 border-l border-border pl-8 sm:pl-10">
          {experience.map((role, i) => (
            <motion.li
              key={role.title + role.period}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative"
            >
              <span
                className={
                  'absolute -left-[calc(2rem+5px)] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-background sm:-left-[calc(2.5rem+5px)] ' +
                  (i === 0 ? 'bg-primary' : 'bg-muted-foreground/50')
                }
              />
              <div className="panel panel-hover p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-heading text-xl font-semibold">
                    {role.title} <span className="text-primary">@ {role.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{role.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{role.location}</p>

                <ul className="mt-5 space-y-3">
                  {role.highlights.map((h) => (
                    <li key={h.text.slice(0, 32)} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>
                        <Emphasis text={h.text} strong={h.strong} />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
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
