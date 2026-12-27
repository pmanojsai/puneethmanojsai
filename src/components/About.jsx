import { motion } from 'framer-motion';
import { Award, Cpu, Users, ShieldCheck, ArrowUpRight, ArrowRight } from 'lucide-react';
import { RoyalButton } from './ui/RoyalPrimitives';
import { KineticHeading, KineticText } from './ui/ScrollTypography';

const SILK_EASE = [0.22, 1, 0.36, 1];

export default function About({ onOpenRecruiter }) {
  const stats = [
    { value: '7.9', label: "CGPA · CSIT '27" },
    { value: '01', label: 'Patent Filed' },
    { value: '01', label: 'Paper Published' },
    { value: '05', label: 'Eng & Lead Roles' },
  ];

  const pillars = [
    {
      icon: <Award size={17} className="text-[var(--color-gold)]" />,
      tag: 'Patent',
      title: 'Ojas Raksha · DPDP Vault',
      desc: 'Provisional patent & Dec 2026 published paper on Solidity, AWS KMS, AES-256 & IPFS.',
    },
    {
      icon: <Cpu size={17} className="text-[var(--color-gold)]" />,
      tag: 'AI & Mobile',
      title: 'Good Health 24/7 (MedPilot)',
      desc: 'Building React Native mobile features and engineering workflows for healthcare AI.',
    },
    {
      icon: <Users size={17} className="text-[var(--color-gold)]" />,
      tag: 'Leadership',
      title: 'Algorand & IEEE Web Master',
      desc: 'Mentored a 10-member Web3 team and cut IEEE site load times by 50% with CI/CD.',
    },
    {
      icon: <ShieldCheck size={17} className="text-[var(--color-gold)]" />,
      tag: 'Certified',
      title: 'AWS SAA, CCP & MongoDB',
      desc: 'AWS Solutions Architect – Associate, Cloud Practitioner & MongoDB Associate Developer.',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-end lg:items-center justify-end px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-44 sm:pt-48 pb-20 lg:py-24 overflow-hidden"
    >
      {/* Desktop: Clean gradient keeping 3D portrait unobstructed on the left */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 45%, rgba(10,10,10,0.62) 56%, rgba(10,10,10,0.92) 100%)',
        }}
      />

      {/* Mobile: Deep top-to-bottom readability scrim keeping upper portrait clean */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.08) 0%, rgba(10,10,10,0.72) 28%, rgba(10,10,10,0.92) 52%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: SILK_EASE }}
        className="w-full lg:w-[47%] lg:max-w-[575px] xl:max-w-[615px] ml-auto"
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-3">
          <span className="h-[1px] w-6 bg-[var(--color-gold)]/70" />
          <span className="eyebrow">02 · About Me</span>
        </div>

        {/* Monumental Display Headline + Gilded Editorial Accent */}
        <KineticHeading
          primary="Curious Builder."
          accent="Systems Architect."
          align="left"
          className="font-display text-3xl sm:text-4xl xl:text-[3.1rem] leading-[0.96] tracking-[-0.025em] mb-5"
        />

        {/* Clean High-Signal Narrative */}
        <KineticText parallax={8}>
          <p className="body-md text-[var(--color-stone)] mb-8 max-w-xl">
            I&apos;m a B.Tech CSIT undergraduate at{' '}
            <span className="text-[var(--color-parchment)] font-medium">KL University</span>{' '}
            (Class of 2027), Open Source AI Fellow at{' '}
            <span className="text-[var(--color-parchment)] font-medium">Good Health 24/7 (MedPilot)</span>{' '}
            building with <span className="text-[var(--color-parchment)] font-medium">React Native</span>,
            and former Frontend Developer Intern at{' '}
            <span className="text-[var(--color-parchment)] font-medium">Udhi Technologies</span> (UK remote)—shipping
            fast, secure, and thoughtful software across Web, Mobile, Cloud, AI, and Web3.
          </p>
        </KineticText>

        {/* Clean Hairline Metrics Bar (Zero inner boxes) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-5 mb-8 border-y border-white/10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl text-[var(--color-parchment)] tracking-[-0.02em] tabular-nums leading-none">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] font-medium text-[var(--color-stone)] mt-2 tracking-wider uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Unified Smooth Hairline Bento Surface (No box-inside-box clutter) */}
        <div className="rounded-md border border-[var(--color-gold)]/22 bg-[#0D0A0B]/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {pillars.map((item, idx) => (
              <div
                key={item.title}
                className={`group p-5 sm:p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--color-burgundy)]/25 ${idx % 2 === 0 ? 'sm:border-r sm:border-white/[0.07]' : ''
                  } ${idx < 2 ? 'border-b border-white/[0.07]' : idx === 2 ? 'border-b sm:border-b-0 border-white/[0.07]' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[var(--color-gold)]">
                      {item.tag}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={13}
                    className="text-[var(--color-gold)]/0 group-hover:text-[var(--color-gold)] transition-all duration-300 -translate-x-1 group-hover:translate-x-0"
                  />
                </div>

                <h3 className="font-sans text-[15px] font-semibold text-[var(--color-parchment)] group-hover:text-[var(--color-parchment-light)] transition-colors mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-[13px] font-sans text-[var(--color-stone)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Action Row */}
        <div className="flex flex-wrap items-center gap-5">
          <RoyalButton onClick={onOpenRecruiter} variant="primary" showArrow>
            Executive Brief
          </RoyalButton>

          <a
            href="#experience"
            className="group inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[var(--color-stone)] hover:text-[var(--color-gold)] transition-colors"
          >
            <span>Explore Experience</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
