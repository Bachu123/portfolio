import { brand } from '@/lib/brands';

// "Trusted by" style strip, but honest: the tools I ship with, scrolling.
const tools = [
  'Python',
  'PyTorch',
  'LangChain',
  'OpenAI API',
  'Microsoft Azure',
  'TensorFlow',
  'scikit-learn',
  'TypeScript',
  'React',
  'PostgreSQL',
  'Supabase',
  'Redis',
  'Apache Superset',
  'Flask',
  'Node.js',
];

function Strip({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {tools.map((t) => {
        const [Icon] = brand[t];
        return (
          <li key={t} className="flex items-center gap-2.5 whitespace-nowrap text-foreground/45 transition-colors hover:text-foreground">
            <Icon className="h-5 w-5" />
            <span className="text-[15px] font-semibold tracking-tight">{t === 'Microsoft Azure' ? 'Azure' : t}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Tools I build with" className="border-b border-border bg-card">
      <div className="section-container flex items-center gap-8 py-7">
        <p className="w-28 shrink-0 text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-foreground">
          Shipping
          <br />
          production AI with
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee flex w-max hover:[animation-play-state:paused]">
            <Strip />
            <Strip hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
