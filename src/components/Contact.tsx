import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useToast } from '@/hooks/use-toast';
import { profile } from '@/data/profile';

const channels = [
  { icon: Linkedin, label: 'LinkedIn', value: 'mubashir-buhari', href: profile.linkedin },
  { icon: Github, label: 'GitHub', value: profile.githubHandle, href: profile.github },
];

const field =
  'w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/15';

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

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
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio: message from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({ title: 'Message sent', description: "Thanks for reaching out. I'll reply soon." });
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast({
        title: 'Could not send',
        description: `Please email me directly at ${profile.email}.`,
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          index="07"
          label="contact"
          title="Let's build something that ships."
          description="Open to AI Engineer, ML Engineer, Data Scientist, Forward Deployed Engineer (FDE) and applied AI / LLM roles, remote or on-site. I reply to every message."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <div className="panel p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Email</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="truncate font-heading text-lg font-medium tracking-tight hover:text-accent sm:text-xl">
                  {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-hover group flex items-center gap-4 p-5"
              >
                <Icon className="h-5 w-5 text-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <p className="font-mono text-xs text-muted-foreground">{value}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}

            <p className="px-1 font-mono text-xs text-muted-foreground">Based in {profile.location}.</p>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="panel space-y-4 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-medium">Name</span>
                <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium">Email</span>
                <input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
              </label>
            </div>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Message</span>
              <textarea
                required
                rows={6}
                className={field + ' resize-none'}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What are you building?"
              />
            </label>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {sending ? 'Sending…' : 'Send message'}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Mail className="h-3.5 w-3.5" />
              Goes straight to my inbox.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
