import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Illustration of a coordinator / specialist topology with the same shape as Genie:
// 1 coordinator, 11 specialist agents, 94 tools. The trace below it is simulated.

const SIZE = 520;
const C = SIZE / 2;
const AGENTS = 11;
const TOOLS = 94;
const R_AGENT = 140;
const R_TOOL = 222;

type Hop = { id: number; agent: number; tool: number; ms: number };

const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
};

const pad = (n: number, w: number) => String(n).padStart(w, '0');

export default function AgentGraph() {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.2 });
  const [hops, setHops] = useState<Hop[]>([]);
  const counter = useRef(0);

  const agents = useMemo(() => Array.from({ length: AGENTS }, (_, i) => polar(R_AGENT, (360 / AGENTS) * i)), []);
  const tools = useMemo(() => Array.from({ length: TOOLS }, (_, i) => polar(R_TOOL, (360 / TOOLS) * i)), []);

  useEffect(() => {
    if (reduce || !inView) return;
    const tick = () => {
      const agent = Math.floor(Math.random() * AGENTS);
      const angle = (360 / AGENTS) * agent + (Math.random() - 0.5) * (360 / AGENTS);
      const tool = (Math.round(angle / (360 / TOOLS)) + TOOLS) % TOOLS;
      counter.current += 1;
      const hop = { id: counter.current, agent, tool, ms: 120 + Math.floor(Math.random() * 680) };
      setHops((prev) => [hop, ...prev].slice(0, 4));
    };
    tick();
    const t = window.setInterval(tick, 1400);
    return () => window.clearInterval(t);
  }, [reduce, inView]);

  const active = hops[0];

  return (
    <div ref={ref} className="panel relative overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.12)]">
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted" />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">orchestration.graph</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          {reduce ? 'static' : 'live'}
        </span>
      </div>

      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto block w-full max-w-[460px]" role="img" aria-label="Diagram of one coordinator agent connected to 11 specialist agents and 94 tools">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.28" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* rings */}
        <circle cx={C} cy={C} r={R_AGENT} fill="none" stroke="hsl(var(--border))" strokeDasharray="2 6" />
        <circle cx={C} cy={C} r={R_TOOL} fill="none" stroke="hsl(var(--border))" strokeDasharray="1 5" />

        {/* coordinator → agent edges */}
        {agents.map((a, i) => (
          <line
            key={`e${i}`}
            x1={C}
            y1={C}
            x2={a.x}
            y2={a.y}
            stroke={active?.agent === i ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
            strokeOpacity={active?.agent === i ? 0.9 : 1}
            strokeWidth={active?.agent === i ? 1.5 : 1}
            style={{ transition: 'stroke 300ms' }}
          />
        ))}

        {/* active agent → tool edge */}
        {active && (
          <line
            x1={agents[active.agent].x}
            y1={agents[active.agent].y}
            x2={tools[active.tool].x}
            y2={tools[active.tool].y}
            stroke="hsl(var(--accent))"
            strokeOpacity="0.8"
            strokeDasharray="3 3"
          />
        )}

        {/* tools */}
        {tools.map((t, i) => (
          <circle
            key={`t${i}`}
            cx={t.x}
            cy={t.y}
            r={active?.tool === i ? 4.5 : 2}
            fill={active?.tool === i ? 'hsl(var(--accent))' : 'hsl(var(--muted-foreground) / 0.35)'}
            style={{ transition: 'all 300ms' }}
          />
        ))}

        {/* packet */}
        {active && !reduce && (
          <motion.circle
            key={active.id}
            r={4}
            fill="hsl(var(--accent))"
            initial={{ cx: C, cy: C, opacity: 0 }}
            animate={{
              cx: [C, agents[active.agent].x, tools[active.tool].x, agents[active.agent].x, C],
              cy: [C, agents[active.agent].y, tools[active.tool].y, agents[active.agent].y, C],
              opacity: [1, 1, 1, 1, 0],
            }}
            transition={{ duration: 1.3, ease: 'easeInOut', times: [0, 0.3, 0.5, 0.7, 1] }}
          />
        )}

        {/* agents */}
        {agents.map((a, i) => {
          const on = active?.agent === i;
          return (
            <g key={`a${i}`}>
              <circle cx={a.x} cy={a.y} r={17} fill="hsl(var(--card))" stroke={on ? 'hsl(var(--primary))' : 'hsl(var(--border))'} strokeWidth={on ? 2 : 1} style={{ transition: 'stroke 300ms' }} />
              <text x={a.x} y={a.y + 3.5} textAnchor="middle" className="font-mono" fontSize="10" fill={on ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'}>
                {pad(i + 1, 2)}
              </text>
            </g>
          );
        })}

        {/* coordinator */}
        <circle cx={C} cy={C} r={70} fill="url(#core)" />
        <circle cx={C} cy={C} r={34} fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        <text x={C} y={C + 4} textAnchor="middle" className="font-mono" fontSize="11" fontWeight="600" fill="hsl(var(--primary))">
          coord
        </text>
      </svg>

      {/* trace */}
      <div className="border-t border-border bg-secondary/50 px-4 py-3 font-mono text-[11px] leading-6" aria-hidden="true">
        <div className="mb-1 flex justify-between text-muted-foreground/70">
          <span>trace (simulated)</span>
          <span>1 coordinator &middot; 11 agents &middot; 94 tools</span>
        </div>
        <div className="h-[4.5rem] overflow-hidden">
        {(hops.length ? hops : [{ id: 0, agent: 0, tool: 0, ms: 0 }]).slice(0, 3).map((h, i) => (
          <div key={h.id} className={i === 0 ? 'text-foreground' : 'text-muted-foreground/60'}>
            {h.id === 0 ? (
              <span>coordinator idle</span>
            ) : (
              <>
                <span className="text-primary">coord</span> &rarr; agent_{pad(h.agent + 1, 2)} &rarr; <span className="text-accent">tool_{pad(h.tool + 1, 3)}</span>{' '}
                <span className="text-muted-foreground">{h.ms}ms ok</span>
              </>
            )}
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
