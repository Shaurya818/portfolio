import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export function Contact() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12 });
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback({
        type: 'error',
        text: `Copy unavailable in this browser—email directly at ${PROFILE.contact.email}.`,
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please fill in your name, email address, and message before continuing.',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setFeedback({
      type: 'success',
      text: 'Opening your default email client with your drafted message.',
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="surface-obsidian hairline-t relative overflow-x-clip py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle closing architectural halo */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(640px 320px at 50% 100%, rgba(200,176,132,0.09), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Closing Statement & Direct Channels */}
          <div className="lg:col-span-7">
            <h2
              data-visible={inView}
              className="reveal font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.01] font-semibold tracking-[-0.035em] text-[#EDEFF3]"
            >
              Let&apos;s build something
              <br />
              <span className="text-[#dfd0b2]">worth remembering.</span>
            </h2>

            <p
              data-visible={inView}
              className="reveal reveal-stagger-1 mt-6 max-w-[50ch] text-base leading-relaxed text-[#A4AAB8] sm:text-lg"
            >
              Questions, feedback or ideas for a project? Email is the fastest way to reach me.
            </p>

            {/* Primary Email Action Row */}
            <div
              data-visible={inView}
              className="reveal reveal-stagger-2 mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="btn-press inline-flex items-center gap-2.5 rounded-full bg-[#EDEFF3] px-6 py-3.5 text-sm font-medium text-[#070709] hover:bg-[#dfd0b2]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.85} />
                <span>{PROFILE.contact.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-[#edeff3]/18 bg-[#14161b] px-5 py-3.5 text-sm font-medium text-[#EDEFF3] hover:border-[#c8b084]/55 hover:text-[#dfd0b2]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#dfd0b2]" strokeWidth={2} />
                    <span className="text-[#dfd0b2]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Live region for screen-reader copy confirmation */}
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>

            {/* Social Links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#edeff3]/10 pt-6">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn-press link-underline inline-flex items-center gap-2 text-sm font-medium text-[#A4AAB8] hover:text-[#EDEFF3]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-press link-underline inline-flex items-center gap-2 text-sm font-medium text-[#A4AAB8] hover:text-[#EDEFF3]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>

            <p className="mt-5 max-w-[52ch] text-xs leading-relaxed text-[#7f8696]">
              {PROFILE.contact.note}
            </p>
          </div>

          {/* Right Minimal Draft Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#edeff3]/12 bg-[#0d0e12]/90 p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-medium text-[#EDEFF3]">Draft a message</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7f8696]">
                Opens your email app directly—no third-party trackers or fake backend sends.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#A4AAB8]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[#edeff3]/12 bg-[#070709] px-4 py-3 text-sm text-[#EDEFF3] placeholder:text-[#7f8696]/70 focus:border-[#c8b084]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#A4AAB8]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#edeff3]/12 bg-[#070709] px-4 py-3 text-sm text-[#EDEFF3] placeholder:text-[#7f8696]/70 focus:border-[#c8b084]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#A4AAB8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you're building or exploring."
                    className="mt-2 w-full resize-none rounded-xl border border-[#edeff3]/12 bg-[#070709] px-4 py-3 text-sm text-[#EDEFF3] placeholder:text-[#7f8696]/70 focus:border-[#c8b084]/60 focus:outline-none"
                  />
                </div>
              </div>

              {feedback && (
                <p
                  role="alert"
                  className={`mt-4 text-xs leading-relaxed ${
                    feedback.type === 'error' ? 'text-[#e5a496]' : 'text-[#dfd0b2]'
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                className="btn-press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#c8b084]/50 bg-[#c8b084]/14 px-5 py-3 text-sm font-medium text-[#dfd0b2] hover:bg-[#c8b084]/24"
              >
                <span>Open in Mail App</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
