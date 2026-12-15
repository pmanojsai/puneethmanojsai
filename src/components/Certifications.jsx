import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { certificationsData } from '../data/certifications';
import { CornerBrackets, RoyalChip, SectionHeader } from './ui/RoyalPrimitives';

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
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.85) 100%)',
        }}
      />

      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto relative z-10">
        <SectionHeader
          eyebrow="Vol. VI · Verified Credentials"
          title="Certifications"
          subtitle="Industry-validated credentials across Cloud Architecture, Databases, Backend & AI."
          align="right"
          className="mb-8"
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-end gap-2 mb-9">
          {categories.map((cat) => (
            <RoyalChip
              key={cat}
              label={cat}
              active={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            />
          ))}
        </div>

        {/* 2-Column Royal Credential Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((cert, idx) => (
            <motion.article
              layout
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: idx * 0.05, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="royal-card group p-5 sm:p-6 rounded-sm relative flex flex-col justify-between gap-4"
            >
              <CornerBrackets variant="architectural" size={11} inset={6} />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-sm bg-[var(--color-obsidian)]/85 border border-[var(--color-gold)]/30 text-[var(--color-gold)]">
                    <Award size={18} />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--color-gold)]/90 border border-[var(--color-gold)]/25 px-2.5 py-0.5 rounded-full bg-[var(--color-obsidian)]/80">
                    <CheckCircle2 size={11} />
                    <span>{cert.category}</span>
                  </div>
                </div>

                <h3 className="font-display text-base sm:text-lg font-medium text-[var(--color-parchment)] group-hover:text-[var(--color-gold-hover)] transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="text-[11px] font-sans tracking-wider uppercase text-[var(--color-gold)]/85 mt-1 mb-2.5">
                  {cert.issuer}
                </p>
                <p className="body-sm text-[var(--color-stone)]">
                  {cert.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--color-gold)]/12 flex items-center justify-between text-[10px] font-mono tracking-widest text-[var(--color-stone)]">
                <span className="inline-flex items-center gap-1 text-[var(--color-gold)]/85">
                  <ShieldCheck size={12} />
                  <span>VERIFIED</span>
                </span>
                <span>CREDENTIAL // 0{idx + 1}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
