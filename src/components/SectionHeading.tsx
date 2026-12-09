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
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 max-w-2xl"
    >
      <p className="mono-label">
        {index} &mdash; {label}
      </p>
      <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.02em] sm:text-[2.5rem] sm:leading-[1.1]">{title}</h2>
      {description && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>}
    </motion.div>
  );
}
