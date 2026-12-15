import { motion } from 'framer-motion';
import { Trophy, Star, Medal, Zap } from 'lucide-react';
import { awardsData } from '../data/awards';
import {
  CornerBrackets,
  LaurelSprig,
  SectionHeader,
  RoyalChip,
} from './ui/RoyalPrimitives';

const awardMeta = [
  { icon: <Trophy className="text-[var(--color-gold)]" size={20} />, tag: 'Achievement' },
  { icon: <Medal className="text-[var(--color-gold)]" size={20} />, tag: 'Honour' },
  { icon: <Zap className="text-[var(--color-gold)]" size={20} />, tag: 'Patent' },
  { icon: <Star className="text-[var(--color-gold)]" size={20} />, tag: 'Leadership' },
];

export default function Awards() {
  return (
    <section
      id="awards"
      className="relative w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.84) 100%)',
        }}
      />

      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto relative z-10">
        <SectionHeader
          eyebrow="Vol. IV · Accolades"
          title="Honours & Awards"
          subtitle="Recognitions for engineering innovation, patent research, and community leadership."
          align="right"
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {awardsData.map((award, idx) => {
            const meta = awardMeta[idx % awardMeta.length];
            const isPatent = award.title.toLowerCase().includes('patent');

            return (
              <motion.article
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`royal-card ${
                  isPatent ? 'royal-card-elevated' : ''
                } group p-6 rounded-sm relative flex flex-col justify-between gap-5`}
              >
                <CornerBrackets
                  variant={isPatent ? 'filigree' : 'architectural'}
                  size={isPatent ? 16 : 12}
                  inset={7}
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)]/85">
                      <LaurelSprig side="left" className="w-3.5 h-4 opacity-80" />
                      {meta.icon}
                      <LaurelSprig side="right" className="w-3.5 h-4 opacity-80" />
                    </div>
                    <RoyalChip label={meta.tag} active={isPatent} />
                  </div>

                  <h3 className="font-display text-lg font-medium text-[var(--color-parchment)] group-hover:text-[var(--color-gold-hover)] transition-colors leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-[11px] font-sans tracking-wider uppercase text-[var(--color-gold)]/85 mt-1 mb-3">
                    {award.organization}
                  </p>
                  <p className="body-sm text-[var(--color-stone)]">
                    {award.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--color-gold)]/15 flex justify-between items-center text-[10px] font-mono tracking-[0.2em] text-[var(--color-stone)]">
                  <span>YEAR OF RECORD</span>
                  <span className="text-[var(--color-gold)] font-semibold">{award.year}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
