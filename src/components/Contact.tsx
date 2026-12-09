import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { profile } from '@/data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

const field =
  'w-full rounded-[4px] border border-transparent bg-secondary px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-[hsl(var(--orange))] focus:bg-card';

function Tile({ label, value, href, delay }: { label: string; value: string; href?: string; delay: number }) {
  const body = (
    <>
      <span className="text-xs text-muted-foreground">{label}:</span>
      <span className="flex items-end justify-between gap-2 text-[15px] font-semibold leading-snug">
        <span className="break-words">{value}</span>
        {href && <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--orange))]" />}
      </span>
    </>
  );
  const cls = 'group flex min-h-[150px] flex-col justify-between rounded-[4px] bg-secondary p-4 transition-colors sm:min-h-[170px]';
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay, ease }}>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={cls + ' hover:bg-muted'}>
          {body}
        </a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </motion.div>
  );
}

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      // FormSubmit forwards the message to the inbox. The first submission sends a one-time
      // activation email to that address; messages arrive after it is confirmed.
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Portfolio: message from ${form.name}`, _template: 'table', _captcha: 'false' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({ title: 'Message sent', description: "Thanks for reaching out. I'll reply soon." });
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast({ title: 'Could not send', description: `Please email me directly at ${profile.email}.`, variant: 'destructive' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="section-container">
        {/* masthead */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <p className="text-[13px] font-semibold uppercase tracking-tight">
            {profile.firstName}
            <sup>&reg;</sup>
          </p>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 className="display text-[clamp(3.4rem,12vw,10.5rem)]">Contact me</h2>
            <p className="mb-2 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">&copy;{year}</span> [Let&apos;s talk]
            </p>
          </div>
        </motion.div>

        {/* get in touch + tiles */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-5"
          >
            <span className="tag">
              <span className="text-[hsl(var(--orange))]">&#10043;</span> Ready to start?
            </span>
            <h3 className="display mt-5 text-[clamp(2.4rem,4.5vw,3.75rem)]">
              Get in
              <br />
              touch
            </h3>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Hiring for an AI Engineer, ML Engineer, Data Scientist, Forward Deployed Engineer or applied AI / LLM role? I reply to every message.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}?subject=Let%27s%20talk`}
                className="group inline-flex items-center gap-4 border-l-[3px] border-[hsl(var(--orange))] bg-card py-1.5 pl-4 pr-1.5 text-[12px] font-semibold uppercase tracking-wide shadow-sm transition-shadow hover:shadow-md"
              >
                Book a call
                <span className="flex h-7 w-7 items-center justify-center bg-[hsl(var(--orange))] text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <button onClick={copyEmail} className="inline-flex items-center gap-2 px-3 py-2 text-[12px] font-medium text-muted-foreground hover:text-foreground">
                {copied ? <Check className="h-4 w-4 text-[hsl(var(--orange))]" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <Tile label="Based in" value={profile.location} delay={0} />
            <Tile label="Open to" value="AI / ML Engineer, Data Scientist, FDE" delay={0.06} />
            <Tile label="LinkedIn" value="mubashir-buhari" href={profile.linkedin} delay={0.12} />
            <Tile label="Email" value={profile.email} href={`mailto:${profile.email}`} delay={0.18} />
          </div>
        </div>

        {/* form on an abstract orange panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease }}
          className="relative mt-20 overflow-hidden rounded-xl p-4 sm:p-8 lg:p-12"
          style={{
            background:
              'radial-gradient(ellipse 50% 70% at 75% 30%, hsl(330 70% 45% / 0.65), transparent 70%), radial-gradient(ellipse 60% 80% at 20% 90%, hsl(28 100% 55% / 0.9), transparent 70%), radial-gradient(ellipse 70% 60% at 90% 100%, hsl(190 70% 35% / 0.55), transparent 70%), linear-gradient(135deg, hsl(12 85% 42%), hsl(18 90% 50%))',
          }}
        >
          <img src="/images/portrait.webp" alt="" aria-hidden className="pointer-events-none absolute -right-10 bottom-0 h-[115%] opacity-35 mix-blend-soft-light blur-[6px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <form onSubmit={submit} className="mx-auto w-full max-w-sm overflow-hidden rounded-[6px] bg-card shadow-[0_30px_80px_-20px_rgba(60,10,0,0.55)] lg:mx-0">
              <div className="flex h-24 items-center justify-center bg-gradient-to-br from-[hsl(var(--orange-deep))] to-[hsl(var(--orange))] text-lg font-semibold text-white">
                {profile.firstName}
                <sup className="text-[10px]">&reg;</sup>
              </div>
              <div className="space-y-4 p-5">
                <p className="text-center text-base font-semibold">Reach out to me</p>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold">Full name*</span>
                  <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold">E-mail*</span>
                  <input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold">Message*</span>
                  <textarea
                    required
                    rows={4}
                    className={field + ' resize-none'}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What are you building?"
                  />
                </label>
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#0d0d0d] py-3 text-[12px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[hsl(var(--orange))] disabled:opacity-60"
                >
                  {sending && <Loader2 className="h-4 w-4 animate-spin" />}
                  {sending ? 'Sending…' : 'Send message'}
                </button>
              </div>
            </form>

            <div className="text-white">
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-white px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-foreground">
                <span className="text-[hsl(var(--orange))]">&#10043;</span> Contact me
              </span>
              <p className="display mt-5 text-[clamp(2.6rem,6vw,5rem)] drop-shadow-[0_6px_24px_rgba(60,10,0,0.35)]">
                Let&apos;s build
                <br />
                together
              </p>
              <p className="mt-10 text-2xl text-white">&#10022;</p>
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-wide">Results-driven AI</p>
              <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-white/80">
                Agents, learning loops and the infrastructure under them, taken from idea to production and measured by what they save.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
