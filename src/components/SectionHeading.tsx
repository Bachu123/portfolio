import { motion } from 'framer-motion';

type Props = {
  index: string;
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ index, label, title, description }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-12 max-w-2xl"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="text-muted-foreground">{index} /</span> {label}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>}
    </motion.div>
  );
}
