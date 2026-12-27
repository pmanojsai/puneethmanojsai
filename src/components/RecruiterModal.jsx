import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Mail, Briefcase, GraduationCap, Code } from 'lucide-react';
import { CornerBrackets, RoyalButton } from './ui/RoyalPrimitives';

export default function RecruiterModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Executive Candidate Brief"
          className="fixed inset-0 z-[9999] bg-[var(--color-obsidian)]/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            className="royal-card royal-card-elevated max-w-xl w-full p-6 sm:p-8 rounded-sm relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <CornerBrackets variant="filigree" size={20} inset={8} hoverExpand={false} />

            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 z-30 p-2 rounded-sm border border-[var(--color-gold)]/35 bg-[var(--color-obsidian)]/80 text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer"
              aria-label="Close Executive Brief"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
              <span className="eyebrow text-[10px]">Executive Candidate Brief</span>
            </div>

            <h3 className="heading-xl text-[var(--color-parchment)] mb-1">
              Puneeth Manoj Sai
            </h3>
            <p className="text-xs font-mono tracking-wider text-[var(--color-gold)] mb-6 uppercase">
              Full Stack · React Native · Web3 · Applied AI
            </p>

            <div className="space-y-3 mb-6 text-xs font-sans">
              <div className="p-3.5 bg-[var(--color-obsidian)]/80 border border-[var(--color-gold)]/20 rounded-sm flex items-start gap-3">
                <Briefcase size={16} className="text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="eyebrow block text-[9px] mb-0.5 text-[var(--color-stone)]">
                    Current Engagement
                  </span>
                  <span className="font-semibold text-[var(--color-parchment)]">
                    Open Source AI Fellow at Good Health 24/7 (MedPilot)
                  </span>
                  <span className="text-[var(--color-stone)] block text-[11px] font-mono mt-0.5">
                    Jul 2026 – Present (Concurrent) · Remote · Prior: Udhi Tech (Aug – Nov 2026, UK Remote)
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[var(--color-obsidian)]/80 border border-[var(--color-gold)]/20 rounded-sm flex items-start gap-3">
                <Code size={16} className="text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="eyebrow block text-[9px] mb-0.5 text-[var(--color-stone)]">
                    Core Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {['React.js', 'Next.js', 'React Native', 'TypeScript', 'Node.js', 'Spring Boot', 'Python', 'Solidity', 'AWS SAA'].map(
                      (s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 bg-[var(--color-burgundy-deep)]/60 border border-[var(--color-gold)]/30 text-[10px] font-mono text-[var(--color-parchment)] rounded-sm"
                        >
                          {s}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-[var(--color-obsidian)]/80 border border-[var(--color-gold)]/20 rounded-sm flex items-start gap-3">
                <GraduationCap size={16} className="text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="eyebrow block text-[9px] mb-0.5 text-[var(--color-stone)]">
                    Academic Background
                  </span>
                  <span className="font-semibold text-[var(--color-parchment)]">
                    KL University — B.Tech CSIT
                  </span>
                  <span className="text-[var(--color-stone)] block text-[11px] font-mono mt-0.5">
                    Class of 2027 · CGPA 7.9 · Provisional Patent &amp; Published Paper (2026)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--color-gold)]/18">
              <RoyalButton
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Puneeth_Manoj_Sai_Resume.pdf"
                variant="primary"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText size={13} />
                  <span>Download Resume</span>
                </span>
              </RoyalButton>

              <RoyalButton href="mailto:2320090028csit@gmail.com" variant="secondary">
                <span className="inline-flex items-center gap-2">
                  <Mail size={13} />
                  <span>Email</span>
                </span>
              </RoyalButton>

              <RoyalButton
                href="https://linkedin.com/in/p-puneeth-manoj-sai-978758289"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                showArrow
              >
                LinkedIn
              </RoyalButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
