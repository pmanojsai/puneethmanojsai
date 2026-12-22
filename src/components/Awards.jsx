import { motion } from 'framer-motion';
import { Trophy, Star, Medal, Zap, ArrowUpRight } from 'lucide-react';
import { awardsData } from '../data/awards';
import { SectionHeader } from './ui/RoyalPrimitives';

const SILK_EASE = [0.22, 1, 0.36, 1];

const awardMeta = [
  { icon: <Trophy className="text-[var(--color-gold)]" size={16} />, tag: 'Achievement' },
  { icon: <Medal className="text-[var(--color-gold)]" size={16} />, tag: 'Honour' },
  { icon: <Zap className="text-[var(--color-gold)]" size={16} />, tag: 'Patent' },
  { icon: <Star className="text-[var(--color-gold)]" size={16} />, tag: 'Leadership' },
];

export default function Awards() {
  return (
    <section
      id="awards"
      className="relative w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-40 sm:pt-44 pb-20 lg:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.84) 100%)',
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
          eyebrow="Vol. IV · Accolades"
          title="Honours & Awards"
          subtitle="Recognitions for engineering innovation, patent research, and community leadership."
          align="right"
          className="mb-10"
        />

        {/* Unified Architectural Hairline Bento Surface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: SILK_EASE }}
          className="rounded-md border border-[var(--color-gold)]/24 bg-[#0D0A0B]/82 backdrop-blur-xl shadow-[0_24px_55px_rgba(0,0,0,0.72)] overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {awardsData.map((award, idx) => {
              const meta = awardMeta[idx % awardMeta.length];
              const isPatent = award.title.toLowerCase().includes('patent');
              const hasRightBorder = idx % 2 === 0;
              const hasBottomBorder = idx < awardsData.length - 2;
              const hasMobileBottom = idx < awardsData.length - 1;

              return (
                <article
                  key={award.title}
                  className={`group p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPatent
                      ? 'bg-gradient-to-br from-[#2B0810]/65 via-[#140B0D]/80 to-transparent hover:from-[#420B17]/75'
                      : 'hover:bg-[var(--color-burgundy)]/25'
                  } ${hasRightBorder ? 'sm:border-r sm:border-white/[0.08]' : ''} ${
                    hasBottomBorder
                      ? 'border-b border-white/[0.08]'
                      : hasMobileBottom
                        ? 'border-b sm:border-b-0 border-white/[0.08]'
                        : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      {meta.icon}
                      <span
                        className={`text-[10px] font-mono font-medium tracking-[0.18em] uppercase ${
                          isPatent ? 'text-[#E8B854]' : 'text-[var(--color-gold)]/90'
                        }`}
                      >
                        {meta.tag}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-medium text-[var(--color-stone)] tabular-nums">
                        {award.year}
                      </span>
                      <ArrowUpRight
                        size={12}
                        className="text-[var(--color-gold)]/0 group-hover:text-[var(--color-gold)] transition-all duration-300 -translate-x-1 group-hover:translate-x-0"
                      />
                    </div>
                  </div>

                  <h3 className="font-sans text-[15px] sm:text-base font-semibold tracking-[-0.015em] text-[var(--color-parchment)] group-hover:text-[var(--color-parchment-light)] transition-colors leading-snug mb-1.5">
                    {award.title}
                  </h3>

                  <p className="text-[11px] font-mono tracking-wider uppercase text-[var(--color-gold)]/85 mb-2.5">
                    {award.organization}
                  </p>

                  <p className="body-sm text-[var(--color-stone)]">
                    {award.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
