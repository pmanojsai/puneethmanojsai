import { useState } from 'react';
import { motion } from 'framer-motion';
import { LaurelSprig } from './ui/RoyalPrimitives';

function TechMark({ id }) {
  const common = 'w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 transition-transform duration-300 group-hover:scale-110';

  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11.5 21.5V10.5L22.5 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10.5V17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 14.5H16.5M13 14.5V23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.5 15.2C21.5 14.4 19 14.3 18.4 15.8C17.8 17.3 22.8 17.5 22.5 20.5C22.2 22.8 19.2 23.2 17.8 21.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M9.5 13.5C10.8 9.8 13.4 8.5 16.5 9.5C18.5 10.1 19.6 11.7 21 12.1C22.6 12.6 24.1 12.1 25.5 10.5C24.2 14.2 21.6 15.5 18.5 14.5C16.5 13.9 15.4 12.3 14 11.9C12.4 11.4 10.9 11.9 9.5 13.5Z" fill="currentColor" />
          <path d="M6.5 20.5C7.8 16.8 10.4 15.5 13.5 16.5C15.5 17.1 16.6 18.7 18 19.1C19.6 19.6 21.1 19.1 22.5 17.5C21.2 21.2 18.6 22.5 15.5 21.5C13.5 20.9 12.4 19.3 11 18.9C9.4 18.4 7.9 18.9 6.5 20.5Z" fill="currentColor" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 5C11.8 5 11.5 7 11.5 9.5V12H16.5V13.2H9.2C6.8 13.2 5 14.8 5 18C5 21.2 6.8 22.8 9.2 22.8H11.5V19.8C11.5 17.5 13.2 15.8 15.5 15.8H20.5C22.2 15.8 23.5 14.5 23.5 12.8V8.5C23.5 6.5 21.8 5 16 5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 27C20.2 27 20.5 25 20.5 22.5V20H15.5V18.8H22.8C25.2 18.8 27 17.2 27 14C27 10.8 25.2 9.2 22.8 9.2H20.5V12.2C20.5 14.5 18.8 16.2 16.5 16.2H11.5C9.8 16.2 8.5 17.5 8.5 19.2V23.5C8.5 25.5 10.2 27 16 27Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14" cy="8.5" r="1" fill="currentColor" />
          <circle cx="18" cy="23.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12.5 20V12L19.5 20V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2.5" />
          <path d="M9.5 18.5H15C15 15.2 13.2 13.5 11.5 13.5C9.5 13.5 8.5 15.5 8.5 17.2C8.5 19.5 10 21 12.2 21C13.5 21 14.5 20.4 15 19.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.5 13.8L23 20.8M23 13.8L17.5 20.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M12.5 5H19.5M14 5V11.5L7.5 23.5C6.8 24.8 7.7 26.5 9.2 26.5H22.8C24.3 26.5 25.2 24.8 24.5 23.5L18 11.5V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.2 19.5H21.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M12.5 6.5C11.5 8.2 14.5 9.2 13.5 11.2M17.5 5.5C16.5 7.5 19.5 8.8 18.2 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8.5 14H21.5V19.5C21.5 23 18.8 25.5 15 25.5C11.2 25.5 8.5 23 8.5 19.5V14Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M21.5 15.5H23.8C25.2 15.5 26 16.5 26 17.8C26 19.2 25 20.2 23.5 20.2H21.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 27.5H22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 4C16 4 22.5 10.5 22.5 17.2C22.5 22.2 19.2 25.4 16 27.2C12.8 25.4 9.5 22.2 9.5 17.2C9.5 10.5 16 4 16 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 11V28.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9.5" ry="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 9V22.5C6.5 24.7 10.8 26.5 16 26.5C21.2 26.5 25.5 24.7 25.5 22.5V9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 15.8C6.5 18 10.8 19.8 16 19.8C21.2 19.8 25.5 18 25.5 15.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M8.5 18.5C6.5 18.5 5 17 5 15C5 13.2 6.3 11.7 8 11.5C8.6 8.3 11.5 6 15 6C18.9 6 22 9.1 22 13C24.5 13.2 26.5 15.2 26.5 17.8C26.5 19.8 25 21 23 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 23.5C12.5 26.8 19.5 26.8 24.5 23.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.5 22.5L25.2 23.3L24.2 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="6" y="13" width="4" height="3.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="11" y="13" width="4" height="3.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="16" y="13" width="4" height="3.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="11" y="8.5" width="4" height="3.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="16" y="8.5" width="4" height="3.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M4.5 18.5H23.5C25.2 18.5 26.5 17.2 27.5 15.8C26.5 22.5 21.5 26 15 26C8.5 26 4.5 22.8 4.5 18.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'cicd':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="9" cy="8" r="2.8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="9" cy="24" r="2.8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="23" cy="16" r="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 10.8V21.2M11.8 9.2L20.4 14.6M11.8 22.8L20.4 17.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 5.5L28 26H4L16 5.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'solidity':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 3.5L23.5 13.5L16 17.5L8.5 13.5L16 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 18.5L16 28.5L23.5 18.5L16 22.5L8.5 18.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'algorand':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M6.5 25L15.5 6.5H19.5L25.5 25H21.5L19.5 18.5L15.5 25H11.5L17.5 14L16.2 10.2L10.2 25H6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'ipfs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 4V16M16 16L26.5 10M16 16L5.5 10M16 16V28" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 4L26 8.2V15.5C26 21.8 21.6 26.6 16 28.2C10.4 26.6 6 21.8 6 15.5V8.2L16 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.2 16.2L14.8 18.8L20.2 13.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      // Applied AI / OpenAI-inspired node ring
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 4.5V12M16 20V27.5M4.5 16H12M20 16H27.5M7.8 7.8L13.1 13.1M18.9 18.9L24.2 24.2M24.2 7.8L18.9 13.1M13.1 18.9L7.8 24.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

const TECH_LOGOS = [
  { id: 'react', name: 'REACT.JS', sub: 'UI Systems', group: 'Frontend' },
  { id: 'nextjs', name: 'NEXT.JS', sub: 'SSR & Edge', group: 'Frontend' },
  { id: 'typescript', name: 'TYPESCRIPT', sub: 'Type Safety', group: 'Frontend' },
  { id: 'tailwind', name: 'TAILWIND', sub: 'Design Tokens', group: 'Frontend' },
  { id: 'python', name: 'PYTHON', sub: 'AI & Backend', group: 'Backend & DB' },

  { id: 'nodejs', name: 'NODE.JS', sub: 'Runtime', group: 'Backend & DB' },
  { id: 'express', name: 'EXPRESS.JS', sub: 'REST APIs', group: 'Backend & DB' },
  { id: 'flask', name: 'FLASK', sub: 'AI Services', group: 'Backend & DB' },
  { id: 'java', name: 'JAVA', sub: 'Enterprise', group: 'Backend & DB' },
  { id: 'mongodb', name: 'MONGODB', sub: 'NoSQL Atlas', group: 'Backend & DB' },

  { id: 'postgresql', name: 'POSTGRESQL', sub: 'Relational DB', group: 'Backend & DB' },
  { id: 'aws', name: 'AWS CLOUD', sub: 'KMS · EC2', group: 'Cloud & Security' },
  { id: 'docker', name: 'DOCKER', sub: 'Containers', group: 'Cloud & Security' },
  { id: 'cicd', name: 'GITHUB CI/CD', sub: 'Automation', group: 'Cloud & Security' },
  { id: 'vercel', name: 'VERCEL', sub: 'Edge Deploy', group: 'Cloud & Security' },

  { id: 'security', name: 'DPDP / OWASP', sub: 'App Security', group: 'Cloud & Security' },
  { id: 'solidity', name: 'SOLIDITY', sub: 'Smart Contracts', group: 'Web3 & AI' },
  { id: 'algorand', name: 'ALGORAND', sub: 'Web3 SDK', group: 'Web3 & AI' },
  { id: 'ipfs', name: 'IPFS', sub: 'Decentralized', group: 'Web3 & AI' },
  { id: 'ai', name: 'APPLIED AI', sub: 'LLM & Agents', group: 'Web3 & AI' },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('All');
  const groups = ['All', 'Frontend', 'Backend & DB', 'Cloud & Security', 'Web3 & AI'];

  const visibleTech =
    activeGroup === 'All'
      ? TECH_LOGOS
      : TECH_LOGOS.filter((item) => item.group === activeGroup);

  return (
    <section
      id="skills"
      className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#0B0B0B] z-20 overflow-hidden"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 25% 20%, rgba(90, 14, 30, 0.16) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-14 border-b border-[var(--color-gold)]/15">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-2.5">
              <LaurelSprig side="left" className="w-4 h-4 opacity-90" />
              <span className="eyebrow">Vol. II · Engineering Blueprints</span>
              <LaurelSprig side="right" className="w-4 h-4 opacity-90" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--color-parchment)] leading-[0.96] uppercase">
              Engineering <span className="text-[#E8B154]">Blueprints</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base font-sans text-[var(--color-stone)] max-w-xl">
              Core languages, frameworks, cloud infrastructure, security &amp; Web3 protocols I architect with.
            </p>
          </div>

          {/* Minimal Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {groups.map((grp) => {
              const active = activeGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setActiveGroup(grp)}
                  className={`px-3.5 py-1.5 rounded-sm text-xs font-sans font-semibold tracking-wider uppercase transition-all cursor-pointer border ${
                    active
                      ? 'bg-[var(--color-burgundy)]/80 border-[var(--color-gold)] text-[var(--color-parchment)] shadow-[0_0_14px_rgba(212,175,55,0.22)]'
                      : 'bg-transparent border-white/10 text-[var(--color-stone)] hover:border-[var(--color-gold)]/45 hover:text-[var(--color-parchment)]'
                  }`}
                >
                  {grp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Borderless Museum-Grade Tech Logo Grid (Exact visual rhythm from reference) */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12 sm:gap-y-16 py-4"
        >
          {visibleTech.map((tech, idx) => (
            <motion.div
              layout
              key={tech.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.025 }}
              className="group relative flex flex-col items-center justify-center text-center py-3 select-none"
            >
              {/* Soft Hover Gold Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{
                  background: 'radial-gradient(circle, rgba(212, 175, 55, 0.14) 0%, transparent 70%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-center gap-3 text-[var(--color-stone)]/80 group-hover:text-[var(--color-gold)] transition-colors duration-300">
                <TechMark id={tech.id} />
                <span className="font-display text-xl sm:text-2xl tracking-[0.04em] text-[var(--color-parchment)]/80 group-hover:text-[var(--color-parchment-light)] transition-colors duration-300">
                  {tech.name}
                </span>
              </div>

              <span className="relative z-10 mt-1.5 text-[11px] font-sans tracking-[0.18em] uppercase text-[var(--color-stone)]/0 group-hover:text-[var(--color-gold)]/90 transition-all duration-300">
                {tech.sub}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
