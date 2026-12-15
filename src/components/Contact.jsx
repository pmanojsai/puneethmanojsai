import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Copy, Check, Send, FileBadge } from 'lucide-react';
import {
  CornerBrackets,
  LaurelSprig,
  RoyalButton,
  SectionHeader,
} from './ui/RoyalPrimitives';

const EMAIL = '2320090028@klh.edu.in';

export default function Contact({ onOpenRecruiter }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSendMissive = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName ? `Portfolio Inquiry from ${senderName}` : 'Portfolio Collaboration Inquiry'
    );
    const body = encodeURIComponent(message || 'Hi Puneeth,\n\nI would love to connect regarding...');
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const socialLinks = [
    {
      name: 'Email',
      icon: <Mail size={14} />,
      url: `mailto:${EMAIL}`,
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      url: 'https://linkedin.com/in/p-puneeth-manoj-sai-978758289',
    },
    {
      name: 'GitHub',
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      ),
      url: 'https://github.com/pmanojsai',
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-24 pb-12 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.86) 100%)',
        }}
      />

      <div />

      {/* Main Contact CTA Panel (Matches Attached Design's Contact CTA Card) */}
      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto my-auto relative z-10">
        <SectionHeader
          eyebrow="Vol. VII · Correspondence"
          title="Let's Build Something Meaningful Together."
          subtitle="Open to Full-Stack, Frontend, Web3, and Applied AI engineering roles & high-impact collaborations."
          align="right"
          className="mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card royal-card-elevated group p-7 sm:p-10 rounded-sm relative"
        >
          <CornerBrackets variant="filigree" size={22} inset={10} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Left Column: Direct Actions & Channels */}
            <div className="space-y-6">
              <div>
                <span className="eyebrow text-[10px] block mb-2">Direct Channels</span>
                <p className="body-sm text-[var(--color-stone)]">
                  Reach out directly via email or explore my engineering work across GitHub and LinkedIn.
                </p>
              </div>

              {/* Copy Email Pill */}
              <div className="p-3.5 rounded-sm bg-[var(--color-obsidian)]/85 border border-[var(--color-gold)]/25 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-[9px] font-mono uppercase tracking-widest text-[var(--color-gold)]">
                    Direct Email
                  </span>
                  <span className="block text-xs font-mono text-[var(--color-parchment)] truncate">
                    {EMAIL}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-gold-secondary px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={12} className="text-[var(--color-gold)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} className="text-[var(--color-gold)]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((item) => (
                  <RoyalButton
                    key={item.name}
                    href={item.url}
                    target={item.name === 'Email' ? undefined : '_blank'}
                    rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                    variant="secondary"
                    className="px-4 py-2.5 text-[11px]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="text-[var(--color-gold)]">{item.icon}</span>
                      <span>{item.name}</span>
                    </span>
                  </RoyalButton>
                ))}
              </div>

              {/* Resume & Recruiter Brief */}
              <div className="flex flex-wrap gap-3 pt-2">
                <RoyalButton
                  href="/resume.pdf"
                  download="Puneeth_Manoj_Sai_Resume.pdf"
                  variant="primary"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={13} className="text-[var(--color-gold)]" />
                    <span>Download Resume</span>
                  </span>
                </RoyalButton>

                <button
                  type="button"
                  onClick={onOpenRecruiter}
                  className="btn-gold-secondary px-4 py-3 rounded-sm text-xs font-sans tracking-[0.12em] uppercase inline-flex items-center gap-2 cursor-pointer"
                >
                  <FileBadge size={13} className="text-[var(--color-gold)]" />
                  <span>10s Brief</span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Quick Missive Form */}
            <form onSubmit={handleSendMissive} className="space-y-4">
              <span className="eyebrow text-[10px] block">Send a Quick Note</span>

              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name or Organization
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name / Organization"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[var(--color-obsidian)]/90 border border-[var(--color-gold)]/25 focus:border-[var(--color-gold)] text-xs font-sans text-[var(--color-parchment)] placeholder:text-[var(--color-stone)]/60 outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, product, or architecture challenge..."
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[var(--color-obsidian)]/90 border border-[var(--color-gold)]/25 focus:border-[var(--color-gold)] text-xs font-sans text-[var(--color-parchment)] placeholder:text-[var(--color-stone)]/60 outline-none transition-colors resize-none"
                />
              </div>

              <RoyalButton type="submit" variant="primary" className="w-full">
                <span className="inline-flex items-center gap-2">
                  <Send size={13} className="text-[var(--color-gold)]" />
                  <span>Get in Touch ↗</span>
                </span>
              </RoyalButton>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Royal Footer Colophon */}
      <footer className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto border-t border-[var(--color-gold)]/18 pt-8 mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <LaurelSprig side="left" className="w-4 h-4 opacity-80" />
          <span className="font-display text-sm tracking-[0.22em] text-[var(--color-gold)] uppercase">
            Puneeth Manoj Sai
          </span>
          <LaurelSprig side="right" className="w-4 h-4 opacity-80" />
        </div>

        <p className="text-[11px] font-mono tracking-widest text-[var(--color-stone)] uppercase">
          Hyderabad, IN · Full Stack × Web3 × Applied AI
        </p>
      </footer>
    </section>
  );
}
