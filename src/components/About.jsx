import { motion } from 'framer-motion';
import {
  Shield,
  Award,
  Users,
  Bookmark,
  GraduationCap,
  CalendarCheck,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import {
  CornerBrackets,
  LaurelSprig,
  RoyalButton,
  CircularArrow,
} from './ui/RoyalPrimitives';

export default function About({ onOpenRecruiter }) {
  const metrics = [
    {
      icon: <GraduationCap size={16} className="text-[var(--color-gold)]" />,
      value: '7.81 / 10',
      label: 'CGPA · Class of 2027',
    },
    {
      icon: <CalendarCheck size={16} className="text-[var(--color-gold)]" />,
      value: '30+',
      label: 'Tech Events',
    },
    {
      icon: <Briefcase size={16} className="text-[var(--color-gold)]" />,
      value: '6+',
      label: 'Engineering Roles',
    },
    {
      icon: <Award size={16} className="text-[var(--color-gold)]" />,
      value: '1 Patent',
      label: 'DPDP Filed',
    },
  ];

  const highlights = [
    {
      icon: <Award className="text-[var(--color-gold)]" size={17} />,
      tag: 'Patent',
      title: 'Ojas Raksha',
      desc: 'Patent-filed DPDP-compliant healthcare consent platform on Web3 & IPFS.',
    },
    {
      icon: <Users className="text-[var(--color-gold)]" size={17} />,
      tag: 'IEEE',
      title: 'IEEE Web Master',
      desc: 'Official event websites, international conference portals & digital branding.',
    },
    {
      icon: <Bookmark className="text-[var(--color-gold)]" size={17} />,
      tag: 'Web3',
      title: 'Algorand Tech Lead',
      desc: 'Mentoring student builders and shipping decentralized smart contract DApps.',
    },
    {
      icon: <Shield className="text-[var(--color-gold)]" size={17} />,
      tag: 'Cloud',
      title: 'AWS & MongoDB Certified',
      desc: 'Certified Cloud Practitioner & Associate Developer with production rigor.',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-end px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.5) 60%, rgba(10,10,10,0.85) 100%)',
        }}
      />

      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card group p-6 sm:p-8 rounded-sm relative"
        >
          <CornerBrackets variant="filigree" size={20} inset={8} />

          {/* Header & Bio */}
          <div className="pb-6 border-b border-[var(--color-gold)]/18">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <Sparkles size={12} className="text-[var(--color-gold)]" />
              <span className="eyebrow">About Me · Vol. I</span>
            </div>

            <div className="flex items-center gap-2.5 mb-3">
              <LaurelSprig side="left" className="w-4 h-5 opacity-85 hidden sm:block flex-shrink-0" />
              <h2 className="heading-lg text-[var(--color-parchment)] leading-tight">
                Curious Builder, Community Leader &amp; Product Architect
              </h2>
            </div>

            <p className="body-sm sm:body-md text-[var(--color-stone)] mb-5">
              I&apos;m a B.Tech CSIT undergraduate at <span className="text-[var(--color-parchment)]">KL University</span> (Class of 2027) and Frontend Developer at <span className="text-[var(--color-parchment)]">Udhi Technologies</span>, engineering production-grade web applications, applied AI assistants, and privacy-first Web3 architectures.
            </p>

            <RoyalButton onClick={onOpenRecruiter} variant="primary" showArrow>
              Executive Brief
            </RoyalButton>
          </div>

          {/* Compact 4-Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-5 border-b border-[var(--color-gold)]/15">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="p-2.5 rounded-sm bg-[var(--color-obsidian)]/70 border border-[var(--color-gold)]/15 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  {m.icon}
                  <span className="font-display text-sm sm:text-base font-semibold text-[var(--color-parchment)]">
                    {m.value}
                  </span>
                </div>
                <span className="text-[10px] font-sans text-[var(--color-stone)] leading-tight">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* 4 Royal Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="royal-card group/card relative p-4 sm:p-5 rounded-sm flex flex-col justify-between gap-3"
              >
                <CornerBrackets variant="architectural" size={10} inset={5} />

                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)]/80 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="px-2 py-0.5 rounded-full border border-[var(--color-gold)]/28 bg-[var(--color-obsidian)]/80 text-[9px] font-sans tracking-wider uppercase text-[var(--color-gold)]">
                    {item.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-sm sm:text-base font-medium text-[var(--color-parchment)] group-hover/card:text-[var(--color-gold-hover)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-sans text-[var(--color-stone)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex justify-end">
                  <CircularArrow className="w-7 h-7" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
