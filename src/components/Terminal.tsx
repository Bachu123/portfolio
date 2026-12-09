import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import SectionHeading from '@/components/SectionHeading';
import { profile, experience, projects, skills, metrics, publication } from '@/data/profile';

type Entry = { cmd: string; out: ReactNode };

const PROMPT = 'visitor@mubashir.ai:~$';

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-accent underline-offset-2 hover:underline">
    {children}
  </a>
);

const commands: Record<string, { desc: string; run: () => ReactNode }> = {
  help: {
    desc: 'list commands',
    run: () => (
      <div className="grid grid-cols-[7.5rem_1fr] gap-x-4">
        {Object.entries(commands).map(([k, v]) => (
          <div key={k} className="contents">
            <span className="text-primary">{k}</span>
            <span className="text-muted-foreground">{v.desc}</span>
          </div>
        ))}
      </div>
    ),
  },
  whoami: {
    desc: 'who is this',
    run: () => (
      <div>
        <div className="text-foreground">
          {profile.name} &middot; {profile.role} &middot; {profile.location}
        </div>
        <div className="mt-1 text-muted-foreground">{profile.summary}</div>
        <div className="mt-1">
          <span className="text-emerald-400">open to:</span> <span className="text-muted-foreground">{profile.openTo.join(', ')}</span>
        </div>
      </div>
    ),
  },
  impact: {
    desc: 'numbers that shipped',
    run: () => (
      <div>
        {metrics.map((m) => (
          <div key={m.label}>
            <span className="inline-block w-20 text-primary">
              {m.prefix}
              {m.value}
              {m.suffix}
            </span>
            <span className="text-foreground">{m.label}</span> <span className="text-muted-foreground">({m.detail})</span>
          </div>
        ))}
      </div>
    ),
  },
  experience: {
    desc: 'work history',
    run: () => (
      <div className="space-y-1">
        {experience.map((r) => (
          <div key={r.title + r.period}>
            <span className="text-muted-foreground">[{r.period}]</span> <span className="text-foreground">{r.title}</span>{' '}
            <span className="text-primary">@ {r.company}</span>
          </div>
        ))}
      </div>
    ),
  },
  projects: {
    desc: 'things I built',
    run: () => (
      <div className="space-y-1">
        {projects.map((p) => (
          <div key={p.title}>
            <span className="text-primary">{p.title.toLowerCase().replace(/\s+/g, '-')}</span>{' '}
            <span className="text-muted-foreground">&mdash; {p.kicker}</span>
            {p.links?.[0] && (
              <>
                {' '}
                <Link href={p.links[0].href}>[{p.links[0].label.toLowerCase()}]</Link>
              </>
            )}
          </div>
        ))}
      </div>
    ),
  },
  skills: {
    desc: 'tech I work with',
    run: () => (
      <div className="space-y-1">
        {skills.map((s) => (
          <div key={s.group}>
            <span className="text-primary">{s.group}:</span> <span className="text-muted-foreground">{s.items.join(', ')}</span>
          </div>
        ))}
      </div>
    ),
  },
  paper: {
    desc: 'publication',
    run: () => (
      <div>
        <div className="text-foreground">{publication.title}</div>
        <div className="text-muted-foreground">
          {publication.role} &middot; <Link href={publication.href}>{publication.venue}</Link>
        </div>
      </div>
    ),
  },
  contact: {
    desc: 'reach me',
    run: () => (
      <div>
        <div>
          email&nbsp;&nbsp;&nbsp;&nbsp;<Link href={`mailto:${profile.email}`}>{profile.email}</Link>
        </div>
        <div>
          linkedin&nbsp;<Link href={profile.linkedin}>{profile.linkedin.replace('https://www.', '')}</Link>
        </div>
        <div>
          github&nbsp;&nbsp;&nbsp;<Link href={profile.github}>{profile.github.replace('https://', '')}</Link>
        </div>
      </div>
    ),
  },
  resume: {
    desc: 'open my resume',
    run: () => {
      window.open(profile.resume, '_blank', 'noopener');
      return <span className="text-muted-foreground">opening resume in a new tab&hellip;</span>;
    },
  },
  clear: { desc: 'clear the screen', run: () => null },
};

const hidden: Record<string, () => ReactNode> = {
  'sudo hire-me': () => {
    window.location.href = `mailto:${profile.email}?subject=Let%27s%20talk`;
    return <span className="text-primary">permission granted. opening your mail client&hellip;</span>;
  },
  ls: () => <span className="text-muted-foreground">about/ experience/ projects/ skills/ contact/ resume.pdf</span>,
  pwd: () => <span className="text-muted-foreground">/home/mubashir/portfolio</span>,
};

const suggestions = ['whoami', 'impact', 'projects', 'skills', 'contact', 'sudo hire-me'];

const intro: Entry = {
  cmd: '',
  out: (
    <span className="text-muted-foreground">
      Welcome. Type <span className="text-primary">help</span> to see commands, or click one below.
    </span>
  ),
};

export default function Terminal() {
  const [history, setHistory] = useState<Entry[]>([intro]);
  const [input, setInput] = useState('');
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  const execute = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (cmd) setPast((p) => [cmd, ...p].slice(0, 30));
    setCursor(-1);
    setInput('');
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    let out: ReactNode;
    if (!cmd) out = null;
    else if (commands[cmd]) out = commands[cmd].run();
    else if (hidden[cmd]) out = hidden[cmd]();
    else
      out = (
        <span className="text-destructive">
          command not found: {cmd}. <span className="text-muted-foreground">Try</span> <span className="text-primary">help</span>
        </span>
      );
    setHistory((h) => [...h, { cmd: raw.trim(), out }]);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') execute(input);
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(cursor + 1, past.length - 1);
      if (past[next] !== undefined) {
        setCursor(next);
        setInput(past[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setInput(next >= 0 ? past[next] : '');
    } else if (e.key === 'Tab') {
      const match = Object.keys(commands).find((c) => input && c.startsWith(input.toLowerCase()));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  return (
    <section id="terminal" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          index="04"
          label="terminal"
          title="Prefer a shell?"
          description="Everything on this page, one command away. Supports history (up/down), tab completion and ctrl+L."
        />

        <div className="dark overflow-hidden rounded-2xl border border-black/80 text-foreground shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]" style={{ backgroundColor: '#131316' }}>
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            <span className="ml-3 font-mono text-[11px] text-muted-foreground">mubashir@portfolio &mdash; zsh</span>
          </div>

          <div
            ref={bodyRef}
            onClick={() => inputRef.current?.focus({ preventScroll: true })}
            className="h-[360px] cursor-text overflow-y-auto bg-[#0c0c0e] p-4 font-mono text-[13px] leading-6 sm:p-5"
          >
            {history.map((h, i) => (
              <div key={i} className="mb-2">
                {h.cmd !== '' && (
                  <div>
                    <span className="text-emerald-400">{PROMPT}</span> <span className="text-foreground">{h.cmd}</span>
                  </div>
                )}
                {h.out && <div className="break-words">{h.out}</div>}
              </div>
            ))}
            <label className="flex items-center gap-2">
              <span className="shrink-0 text-emerald-400">{PROMPT}</span>
              <span className="sr-only">Terminal command</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                className="w-full min-w-0 bg-transparent text-foreground caret-emerald-400 outline-none"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => execute(s)}
                className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
