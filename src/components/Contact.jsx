import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Copy, Check, FileBadge } from 'lucide-react';
import {
  CornerBrackets,
  LaurelSprig,
  RoyalButton,
  SectionHeader,
} from './ui/RoyalPrimitives';
import { soundEngine } from '../utils/soundEngine';

const EMAIL = '2320090028csit@gmail.com';

export default function Contact({ onOpenRecruiter }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      soundEngine.playSuccess();
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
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
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-28 sm:pt-36 pb-12 lg:pt-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.86) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.12) 0%, rgba(10,10,10,0.78) 24%, rgba(10,10,10,0.94) 55%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      <div />

      {/* Main Contact CTA Panel */}
      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto my-auto relative z-10 pt-8 sm:pt-4 lg:pt-0">
        <SectionHeader
          eyebrow="08 · Correspondence"
          title="Let's Build Something"
          accent="Meaningful Together."
          subtitle="Open to Full-Stack, Frontend, Web3, and Applied AI engineering roles & high-impact collaborations."
          align="left"
          className="mb-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="royal-card royal-card-elevated group p-6 sm:p-10 rounded-sm relative"
        >
          <CornerBrackets variant="filigree" size={22} inset={10} />

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="eyebrow text-[10px] block mb-1.5">Direct Channels</span>
                <p className="body-sm text-[var(--color-stone)]">
                  Reach out directly via email or explore my engineering work across GitHub and LinkedIn.
                </p>
              </div>
              <span className="self-start sm:self-center inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)]/80 text-[10px] font-mono tracking-[0.16em] uppercase text-[var(--color-gold)] whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
                Open to Roles
              </span>
            </div>

            {/* Copy Email Pill (full email visible cleanly, >= 44px Copy button) */}
            <div className="p-3.5 sm:p-4 rounded-sm bg-[var(--color-obsidian)]/85 border border-[var(--color-gold)]/28 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-[9px] font-mono uppercase tracking-widest text-[var(--color-gold)] mb-0.5">
                  Direct Email
                </span>
                <span className="block text-xs sm:text-sm font-mono text-[var(--color-parchment)] break-all">
                  {EMAIL}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-gold-secondary min-h-[44px] px-4 py-2.5 rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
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

            {/* Balanced Responsive Social & Primary Actions */}
            <div className="flex flex-col gap-4 pt-3 border-t border-[var(--color-gold)]/15">
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2.5">
                {socialLinks.map((item) => (
                  <RoyalButton
                    key={item.name}
                    href={item.url}
                    target={item.name === 'Email' ? undefined : '_blank'}
                    rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                    variant="secondary"
                    className="w-full sm:w-auto px-3 sm:px-4 py-3 text-[11px]"
                  >
                    <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2">
                      <span className="text-[var(--color-gold)]">{item.icon}</span>
                      <span>{item.name}</span>
                    </span>
                  </RoyalButton>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
                <RoyalButton
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Puneeth_Manoj_Sai_Resume.pdf"
                  variant="primary"
                  className="w-full sm:w-auto min-h-[44px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={13} className="text-[var(--color-gold)]" />
                    <span>Download Resume</span>
                  </span>
                </RoyalButton>

                <button
                  type="button"
                  onClick={onOpenRecruiter}
                  className="btn-gold-secondary w-full sm:w-auto min-h-[44px] px-4 py-3 rounded-sm text-xs font-sans tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileBadge size={13} className="text-[var(--color-gold)]" />
                  <span>10s Brief</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Royal Footer Colophon */}
      <footer className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto border-t border-[var(--color-gold)]/18 pt-8 mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <LaurelSprig side="left" className="w-4 h-4 opacity-80" />
          <span className="font-display text-sm tracking-[0.22em] text-[var(--color-gold)] uppercase whitespace-nowrap">
            Puneeth Manoj Sai
          </span>
          <LaurelSprig side="right" className="w-4 h-4 opacity-80" />
        </div>

        <p className="text-[11px] font-mono tracking-widest text-[var(--color-stone)] uppercase whitespace-nowrap">
          17.3850&deg; N &middot; 78.4867&deg; E &middot; IST (UTC+05:30)
        </p>
      </footer>
    </section>
  );
}
