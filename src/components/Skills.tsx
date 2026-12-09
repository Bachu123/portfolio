import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiApachehadoop,
  SiApachesuperset,
  SiCplusplus,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiGit,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenai,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';
import { TbBrandAzure } from 'react-icons/tb';
import SectionHeading from '@/components/SectionHeading';
import { languages, skills } from '@/data/profile';

// Brand icon + brand colour for tools that have one. Concepts get a neutral marker.
const brand: Record<string, [IconType, string]> = {
  PyTorch: [SiPytorch, '#EE4C2C'],
  TensorFlow: [SiTensorflow, '#FF6F00'],
  'scikit-learn': [SiScikitlearn, '#F7931E'],
  LangChain: [SiLangchain, 'currentColor'],
  LangGraph: [SiLangchain, 'currentColor'],
  'OpenAI API': [SiOpenai, 'currentColor'],
  Python: [SiPython, '#3776AB'],
  TypeScript: [SiTypescript, '#3178C6'],
  JavaScript: [SiJavascript, '#E3B500'],
  'C++': [SiCplusplus, '#00599C'],
  Java: [SiOpenjdk, '#E76F00'],
  Flask: [SiFlask, 'currentColor'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  Express: [SiExpress, 'currentColor'],
  React: [SiReact, '#149ECA'],
  Vue: [SiVuedotjs, '#4FC08D'],
  'Tailwind CSS': [SiTailwindcss, '#06B6D4'],
  PostgreSQL: [SiPostgresql, '#4169E1'],
  MySQL: [SiMysql, '#4479A1'],
  MongoDB: [SiMongodb, '#47A248'],
  Redis: [SiRedis, '#DC382D'],
  Supabase: [SiSupabase, '#3ECF8E'],
  Firebase: [SiFirebase, '#F5A300'],
  'Apache Superset': [SiApachesuperset, '#20A6C9'],
  Hadoop: [SiApachehadoop, '#2F7BC4'],
  Git: [SiGit, '#F05032'],
  'Microsoft Azure': [TbBrandAzure, '#0078D4'],
};

function Row({ name }: { name: string }) {
  const entry = brand[name];
  return (
    <li className="group flex items-center gap-3 py-[7px] text-[14px] text-foreground/85 transition-colors hover:text-foreground">
      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
        {entry ? (
          (() => {
            const [Icon, color] = entry;
            return <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" style={{ color }} />;
          })()
        ) : (
          <span className="h-1.5 w-1.5 rotate-45 bg-muted-foreground/50 transition-colors group-hover:bg-accent" />
        )}
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">{name}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading index="05" label="Stack" title="Technical Stack" description="Tools of the trade." />

        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {skills.map((s, i) => (
            <motion.div
              key={s.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hairline mb-3 flex items-baseline justify-between">
                <h3 className="mono-label">{s.group}</h3>
                <span className="font-mono text-[11px] text-muted-foreground/70">{String(s.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="grid grid-cols-2 gap-x-6">
                {s.items.map((item) => (
                  <Row key={item} name={item} />
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="hairline mb-3 flex items-baseline justify-between">
              <h3 className="mono-label">Spoken</h3>
              <span className="font-mono text-[11px] text-muted-foreground/70">{String(languages.length).padStart(2, '0')}</span>
            </div>
            <ul className="grid grid-cols-2 gap-x-6">
              {languages.map((l) => (
                <Row key={l} name={l} />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
