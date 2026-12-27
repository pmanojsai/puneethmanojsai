import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CHAPTERS = [
  { id: 'home', num: '01', roman: 'I', label: 'Overview', postProjects: false },
  { id: 'about', num: '02', roman: 'II', label: 'About Me', postProjects: false },
  { id: 'skills', num: '03', roman: 'III', label: 'Blueprints', postProjects: false },
  { id: 'projects', num: '04', roman: 'IV', label: 'Projects', postProjects: false },
  { id: 'awards', num: '05', roman: 'V', label: 'Accolades', postProjects: true },
  { id: 'experience', num: '06', roman: 'VI', label: 'Experience', postProjects: true },
  { id: 'certifications', num: '07', roman: 'VII', label: 'Credentials', postProjects: true },
  { id: 'contact', num: '08', roman: 'VIII', label: 'Connect', postProjects: true },
];

const POST_PROJECT_DETAILS = {
  awards: {
    code: '05',
    kicker: 'Accolades',
    title: 'Honours & Patent',
    note: 'Provisional DPDP patent, Dec 2026 paper & IEEE distinction.',
  },
  experience: {
    code: '06',
    kicker: 'Chronology',
    title: 'Engineering Roles',
    note: 'MedPilot AI Fellow · Udhi Tech · Vaults of Code · Algorand Club · IEEE.',
  },
  certifications: {
    code: '07',
    kicker: 'Credentials',
    title: 'Certifications',
    note: 'AWS Solutions Architect (SAA), CCP, MongoDB & Salesforce.',
  },
  contact: {
    code: '08',
    kicker: 'Direct Line',
    title: "Let's Build",
    note: 'Available for SDE, React Native, Web3 & AI.',
  },
};

export default function LeftChapterRail() {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isPostProjects = ['awards', 'experience', 'certifications', 'contact'].includes(activeId);
  const detail = POST_PROJECT_DETAILS[activeId];

  // Hidden on #projects (full-width solid showcase) & small screens
  if (activeId === 'projects') return null;

  return (
    <aside
      aria-label="Chapter Navigation Rail"
      className="hidden xl:flex fixed left-4 2xl:left-6 top-24 bottom-8 z-[35] pointer-events-none flex-col justify-between w-40 2xl:w-44"
    >
      {/* Subtle Ambient Left Glow ONLY after #projects where left void opens up */}
      <AnimatePresence>
        {isPostProjects && detail && (
          <motion.div
            key="post-projects-rail"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex flex-col gap-5"
          >
            {/* Architectural Chapter Header Plaque filling empty left space cleanly */}
            <div className="relative pl-4 border-l border-[var(--color-gold)]/45">
              <span className="block font-display text-5xl text-[var(--color-gold)]/20 leading-none mb-1 select-none">
                {detail.code}
              </span>
              <span className="block text-[10px] font-sans font-semibold tracking-[0.24em] uppercase text-[var(--color-gold)]">
                {detail.kicker}
              </span>
              <span className="block font-sans text-sm font-semibold text-[var(--color-parchment)] mt-0.5">
                {detail.title}
              </span>
              <p className="text-[11px] font-sans text-[var(--color-stone)] leading-relaxed mt-1.5">
                {detail.note}
              </p>
            </div>

            {/* Interactive Chapter Index */}
            <nav className="flex flex-col gap-1.5 pl-4 border-l border-white/10">
              {CHAPTERS.filter((c) => c.postProjects).map((ch) => {
                const active = activeId === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className={`group flex items-center gap-2.5 py-1 text-[11px] font-sans tracking-[0.16em] uppercase transition-colors duration-300 ${
                      active
                        ? 'text-[var(--color-gold)] font-semibold'
                        : 'text-[var(--color-stone)]/70 hover:text-[var(--color-parchment)]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rotate-45 transition-all duration-300 ${
                        active
                          ? 'bg-[var(--color-gold)] shadow-[0_0_8px_#D4AF37] scale-110'
                          : 'border border-[var(--color-gold)]/40 group-hover:border-[var(--color-gold)]'
                      }`}
                    />
                    <span>{ch.label}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Subtle Coordinate Stamp after Projects (always clear of character) */}
      <AnimatePresence>
        {isPostProjects && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pl-4 border-l border-[var(--color-gold)]/25 text-[10px] font-sans tracking-[0.2em] uppercase text-[var(--color-stone)]/75"
          >
            <span className="block text-[var(--color-gold)]/85 font-semibold">PMS · 2026</span>
            <span>Hyderabad, IN</span>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
