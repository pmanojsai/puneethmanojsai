import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/certifications';
import { SectionHeader } from './ui/RoyalPrimitives';

const SILK_EASE = [0.22, 1, 0.36, 1];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Cloud', 'Databases', 'AI & Agents', 'Backend', 'AI', 'Automation'];

  const filtered =
    selectedCategory === 'All'
      ? certificationsData
      : certificationsData.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="certifications"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-40 sm:pt-44 pb-20 lg:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.85) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.45) 36%, rgba(10,10,10,0.78) 100%)',
        }}
      />

      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto relative z-10">
        <SectionHeader
          eyebrow="Vol. VI · Verified Credentials"
          title="Verified"
          accent="Certifications"
          subtitle="Industry-validated credentials across Cloud Architecture, Databases, Backend & AI."
          align="right"
          className="mb-8"
        />

        {/* Segmented Category Filter Capsule */}
        <div className="flex justify-end mb-8">
          <div className="overflow-x-auto max-w-full">
            <div
              role="tablist"
              aria-label="Filter certifications by domain"
              className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-full border border-white/12 bg-[#120D0E]/90 backdrop-blur-md whitespace-nowrap"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3 py-1.5 rounded-full text-[11px] font-sans font-semibold tracking-wide transition-colors duration-300 cursor-pointer ${
                      active
                        ? 'text-[var(--color-parchment-light)]'
                        : 'text-[var(--color-stone)] hover:text-[var(--color-parchment)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#681123] to-[#420915] border border-[var(--color-gold)]/55 shadow-[0_0_16px_rgba(212,175,55,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Unified Architectural Hairline Credential Grid */}
        <motion.div
          layout
          className="rounded-md border border-[var(--color-gold)]/24 bg-[#0D0A0B]/82 backdrop-blur-xl shadow-[0_24px_55px_rgba(0,0,0,0.72)] overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {filtered.map((cert, idx) => {
              const hasRightBorder = idx % 2 === 0;
              const isSecondToLastOdd = idx === filtered.length - 2 && filtered.length % 2 === 0;
              const isLast = idx === filtered.length - 1;
              const hasBottomDesktop = !isLast && !isSecondToLastOdd;

              return (
                <motion.article
                  layout
                  key={cert.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, ease: SILK_EASE }}
                  className={`group p-5 sm:p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--color-burgundy)]/25 ${
                    hasRightBorder ? 'sm:border-r sm:border-white/[0.08]' : ''
                  } ${
                    hasBottomDesktop
                      ? 'border-b border-white/[0.08]'
                      : !isLast
                        ? 'border-b sm:border-b-0 border-white/[0.08]'
                        : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="inline-flex items-center gap-2 text-[var(--color-gold)]">
                      <Award size={15} />
                      <span className="text-[10px] font-mono font-medium uppercase tracking-[0.16em]">
                        {cert.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-emerald-400/90">
                      <CheckCircle2 size={11} />
                      <span>Verified</span>
                    </span>
                  </div>

                  <h3 className="font-sans text-[15px] font-semibold tracking-[-0.015em] text-[var(--color-parchment)] group-hover:text-[var(--color-parchment-light)] transition-colors leading-snug mb-1">
                    {cert.title}
                  </h3>

                  <p className="text-[11px] font-mono tracking-wider uppercase text-[var(--color-gold)]/85 mb-2.5">
                    {cert.issuer}
                  </p>

                  <p className="body-sm text-[var(--color-stone)]">
                    {cert.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
