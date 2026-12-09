import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Props = {
  tag: string;
  title: string;
  muted?: string;
  description?: string;
  className?: string;
};

// Small tag, then a heavy uppercase headline: first words in black, the rest in grey.
export default function SectionHeading({ tag, title, muted, description, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mb-12 lg:mb-16', className)}
    >
      <span className="tag">
        <span className="text-[hsl(var(--orange))]">&#10043;</span>
        {tag}
      </span>
      <h2 className="display mt-5 text-[clamp(2.6rem,7vw,5.5rem)]">
        {title}
        {muted && (
          <>
            {' '}
            <span className="text-foreground/35">{muted}</span>
          </>
        )}
      </h2>
      {description && <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>}
    </motion.div>
  );
}
