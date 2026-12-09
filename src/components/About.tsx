import { motion } from 'framer-motion';
import { Network, RefreshCcw, ServerCog } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { about } from '@/data/profile';

const icons = [Network, RefreshCcw, ServerCog];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading index="01" label="about" title="From feasibility study to production." />

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-lg leading-relaxed text-muted-foreground"
          >
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </motion.div>

          <div className="space-y-4">
            {about.focus.map((f, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="panel panel-hover flex gap-4 p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
