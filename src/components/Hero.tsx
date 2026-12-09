import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import MiniGraph from '@/components/MiniGraph';
import { profile } from '@/data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 1, delay: d, ease } }),
};

// Crosshair "+" marks where the frame lines meet.
function Cross({ className }: { className: string }) {
  return (
    <span aria-hidden className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/60" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/60" />
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const ghostY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const year = new Date().getFullYear();

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[640px] flex-col overflow-hidden text-white sm:min-h-[100svh]"
      style={{
        backgroundColor: 'hsl(var(--orange))',
        backgroundImage:
          'radial-gradient(ellipse 55% 60% at 60% 42%, hsl(22 96% 62% / 0.9), transparent 70%), linear-gradient(180deg, hsl(var(--orange)) 0%, hsl(var(--orange-deep)) 100%)',
      }}
    >
      {/* frame lines + crosshairs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="section-container relative h-full">
          <div className="absolute inset-y-0 left-5 border-l border-white/15 sm:left-8" />
          <div className="absolute inset-y-0 right-5 border-r border-white/15 sm:right-8" />
          <div className="absolute inset-y-0 left-1/3 hidden border-l border-white/10 lg:block" />
          <div className="absolute inset-y-0 left-2/3 hidden border-l border-white/10 lg:block" />
          <div className="absolute inset-x-0 top-[72px] border-t border-white/15" />
          <div className="absolute inset-x-0 top-[44%] border-t border-white/10" />
          <div className="absolute inset-x-0 bottom-24 border-t border-white/15" />
          {['left-5 sm:left-8', 'left-1/3 hidden lg:block', 'left-2/3 hidden lg:block', 'right-5 sm:right-8 translate-x-1/2'].map((x) =>
            ['top-[72px]', 'top-[44%]', 'bottom-24 translate-y-1/2'].map((y) => <Cross key={x + y} className={`${x} ${y}`} />)
          )}
        </div>
      </div>

      {/* film grain */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-[0.12] mix-blend-overlay">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* ghost surname */}
      <motion.div
        aria-hidden
        style={{ y: ghostY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 1.4, delay: 0.1 } }}
        className="display pointer-events-none absolute inset-x-0 top-[14%] -z-10 select-none text-center text-[20vw] text-white/[0.12] sm:top-[11%]"
      >
        {profile.lastName}
      </motion.div>

      {/* portrait */}
      {/* positioning (Tailwind transform) / parallax (framer) / entrance (framer) live on separate elements */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-[5] h-[58%] w-[min(88vw,560px)] -translate-x-1/2 sm:h-[74%] lg:left-[53%]">
        <motion.div style={{ y: portraitY }} className="h-full w-full">
          <motion.img
            src="/images/portrait.webp"
            alt={profile.name}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1.2, delay: 0.2, ease } }}
            className="h-full w-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(80,20,0,0.35)]"
            style={{ maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)' }}
          />
        </motion.div>
      </div>

      <div className="section-container relative flex w-full flex-1 flex-col pt-28 sm:pt-[22vh]">
        {/* tagline */}
        <motion.div variants={rise} initial="hidden" animate="visible" custom={0.35} className="max-w-[19rem] sm:max-w-xs">
          <p className="text-[13px] font-medium uppercase leading-[1.45] tracking-wide">
            I build production agentic AI systems that are reliable, measurable and shipped.
          </p>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">Open to</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {profile.openTo.map((r) => (
              <li key={r} className="rounded-[3px] border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide backdrop-blur-sm">
                {r.replace(' (FDE)', '')}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* thumbnail card */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0, x: 30, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: 2, transition: { duration: 1, delay: 0.7, ease } }}
          whileHover={{ rotate: 0, y: -4 }}
          // short laptop viewports: shrink + lift it so it clears the Let's Talk card
          className="absolute right-5 top-[25%] hidden w-44 bg-white p-1.5 text-foreground shadow-[0_30px_60px_-20px_rgba(60,15,0,0.55)] sm:right-8 md:block lg:w-48 lg:[@media(max-height:820px)]:top-[17%] lg:[@media(max-height:820px)]:w-36 lg:[@media(max-height:620px)]:hidden"
        >
          <div className="aspect-square overflow-hidden">
            <MiniGraph />
          </div>
          <div className="flex items-center justify-between px-1 pb-0.5 pt-2 text-[10px] font-medium uppercase tracking-wide">
            <span>
              <span className="text-[hsl(var(--orange))]">&#10043;</span> Genie
            </span>
            <span className="text-muted-foreground">/Agentic AI</span>
          </div>
        </motion.a>

        {/* bottom: name + let's talk */}
        <div className="mt-auto flex items-end justify-between gap-6 pb-6 sm:pb-8">
          <div>
            <motion.p
              variants={rise}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="text-base font-medium drop-shadow-[0_2px_10px_rgba(80,20,0,0.35)] sm:text-lg"
            >
              &copy;{year} &middot; {profile.role}
            </motion.p>
            <motion.h1
              variants={rise}
              initial="hidden"
              animate="visible"
              custom={0.6}
              className="display mt-1 text-[clamp(3.6rem,12.5vw,11rem)] drop-shadow-[0_10px_30px_rgba(80,20,0,0.25)]"
            >
              {profile.firstName}
              <span className="sr-only"> {profile.lastName}</span>
            </motion.h1>
          </div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1, delay: 0.85, ease } }}
            className="group absolute bottom-[calc(7rem+10vw)] right-5 hidden w-[17rem] items-center gap-3 bg-[#0d0d0d] p-2.5 text-white shadow-2xl sm:right-8 lg:flex"
          >
            <img src="/images/avatar.webp" alt="" className="h-[68px] w-[68px] object-cover" />
            <div className="min-w-0 flex-1 self-stretch py-0.5">
              <div className="flex items-center justify-between text-[11px] text-white/60">
                Let&apos;s Talk <span className="text-[hsl(var(--orange))]">&#10043;</span>
              </div>
              <div className="mt-2 text-sm font-semibold">{profile.name}</div>
              <div className="text-[11px] text-white/60">{profile.role}</div>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center self-end bg-white text-black transition-colors group-hover:bg-[hsl(var(--orange))] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
