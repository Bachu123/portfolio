import { motion } from 'framer-motion';
import { Bot, Brain, Code2, Database, Rocket } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { languages, skills } from '@/data/profile';

const icons = [Bot, Brain, Rocket, Code2, Database];

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading index="05" label="skills" title="The toolkit." />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={s.group}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={'panel panel-hover p-6 ' + (i === 0 ? 'lg:col-span-2' : '')}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="font-heading text-lg font-semibold">{s.group}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 font-mono text-xs text-muted-foreground">
          <span className="text-primary">spoken:</span> {languages.join(' · ')}
        </p>
      </div>
    </section>
  );
}
