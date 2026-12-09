import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useReducedMotion } from 'framer-motion';
import { metrics } from '@/data/profile';

function CountUp({ to, run }: { to: number; run: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!run || reduce) {
      if (reduce) setN(to);
      return;
    }
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to, reduce]);

  return <>{n}</>;
}

export default function Metrics() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section aria-label="Impact" className="border-y border-border bg-card/60 backdrop-blur-sm">
      <div ref={ref} className="section-container grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
        {metrics.map((m) => (
          <div key={m.label} className="px-2 py-8 lg:px-8">
            <div className="font-heading text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              <span className="text-muted-foreground/60">{m.prefix}</span>
              <CountUp to={m.value} run={inView} />
              <span className="text-muted-foreground/60">{m.suffix}</span>
            </div>
            <div className="mt-2 text-sm font-medium text-foreground/90">{m.label}</div>
            <div className="mt-1 text-xs text-muted-foreground">{m.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
