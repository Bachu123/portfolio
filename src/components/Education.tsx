import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, GraduationCap } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { education, publication } from '@/data/profile';

export default function Education() {
  return (
    <section id="education" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading index="06" label="research & education" title="Papers and schools." />

        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <motion.a
            href={publication.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="panel panel-hover group flex flex-col bg-gradient-to-br from-accent/[0.06] to-transparent p-7"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <FileText className="h-4 w-4" />
                Publication &middot; {publication.role}
              </span>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-semibold leading-snug">{publication.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{publication.summary}</p>
            <p className="mt-auto pt-6 font-mono text-xs text-muted-foreground">{publication.venue}</p>
          </motion.a>

          <div className="space-y-5">
            {education.map((e, i) => (
              <motion.div
                key={e.school}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: 0.08 * (i + 1) }}
                className="panel panel-hover flex gap-4 p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">
                    {e.school}, {e.location}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{e.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
