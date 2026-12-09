import { motion, useReducedMotion } from 'framer-motion';

// Small, slowly rotating coordinator + 11 agents glyph for the hero thumbnail card.
export default function MiniGraph() {
  const reduce = useReducedMotion();
  const C = 80;
  const nodes = Array.from({ length: 11 }, (_, i) => {
    const a = ((360 / 11) * i - 90) * (Math.PI / 180);
    return { x: C + 52 * Math.cos(a), y: C + 52 * Math.sin(a) };
  });

  return (
    <svg viewBox="0 0 160 160" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="mg-bg" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#3a2116" />
          <stop offset="100%" stopColor="#120c09" />
        </radialGradient>
      </defs>
      <rect width="160" height="160" fill="url(#mg-bg)" />
      <motion.g
        style={{ originX: '80px', originY: '80px' }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx={C} cy={C} r={52} fill="none" stroke="#ffffff22" strokeDasharray="2 4" />
        {nodes.map((n, i) => (
          <line key={`l${i}`} x1={C} y1={C} x2={n.x} y2={n.y} stroke={i === 2 ? '#f06a35' : '#ffffff30'} strokeWidth={i === 2 ? 1.4 : 0.8} />
        ))}
        {nodes.map((n, i) => (
          <circle key={`n${i}`} cx={n.x} cy={n.y} r={i === 2 ? 5 : 3.6} fill={i === 2 ? '#f06a35' : '#f4f4f2'} />
        ))}
      </motion.g>
      <circle cx={C} cy={C} r={15} fill="#f06a35" opacity="0.25" />
      <circle cx={C} cy={C} r={10} fill="#f4f4f2" />
      <circle cx={C} cy={C} r={4} fill="#f06a35" />
    </svg>
  );
}
