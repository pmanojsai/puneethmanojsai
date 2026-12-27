import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, Download, ArrowUpRight } from 'lucide-react';
import { RoyalButton } from './ui/RoyalPrimitives';
import LetterSwap3D from './ui/LetterSwap3D';

const FOCUS_DOMAINS = ['Full-Stack', 'React Native', 'Applied AI', 'AWS Cloud', 'Web3'];

export default function Hero({ revealed = true }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  });

  // Silky kinetic horizontal separation & subtle fade as user scrolls past Hero
  const line1X = useTransform(smoothScroll, [0, 1], [0, 22]);
  const line2X = useTransform(smoothScroll, [0, 1], [0, -18]);
  const line3X = useTransform(smoothScroll, [0, 1], [0, 14]);
  const heroCopyY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const heroFade = useTransform(smoothScroll, [0, 0.72, 1], [1, 0.88, 0.14]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.065,
        delayChildren: 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full flex items-end lg:items-center justify-start lg:justify-end px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-[44vh] pb-12 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Desktop: Subtle right-side gradient keeping the 3D portrait unobstructed */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 45%, rgba(10,10,10,0.44) 61%, rgba(10,10,10,0.86) 100%)',
        }}
      />

      {/* Mobile: Keep upper 3D portrait bright & unoccluded, strong obsidian scrim under bottom copy */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.12) 28%, rgba(10,10,10,0.82) 45%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      {/* Calm, Editorial Right-Column Hero */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={revealed ? 'visible' : 'hidden'}
        style={{ y: heroCopyY, opacity: heroFade }}
        className="w-full lg:w-[49%] lg:max-w-[590px] xl:max-w-[630px] ml-auto flex flex-col items-start text-left lg:items-end lg:text-right justify-center will-change-transform"
      >
        {/* Hairline Eyebrow */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--color-gold)]">
            Software Development Engineer
          </span>
          <span className="hidden lg:inline-block h-[1px] w-7 bg-[var(--color-gold)]/55" />
        </motion.div>

        {/* Sculptural Display + Italic Serif Name Pairing */}
        <motion.h1
          variants={itemVariants}
          className="mb-5 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
        >
          <motion.span
            style={{ x: line1X }}
            className="block font-display font-medium text-[clamp(1.6rem,4.5vw,2.1rem)] lg:text-[clamp(1.9rem,2.6vw,2.5rem)] tracking-[-0.02em] leading-[1.05] text-[var(--color-stone)]/90 will-change-transform"
          >
            <LetterSwap3D text="Hey, I'm" baseDelay={0.04} active={revealed} />
          </motion.span>
          <motion.span
            style={{ x: line2X }}
            className="block font-display font-bold text-[clamp(2.9rem,9.5vw,4rem)] lg:text-[clamp(3.6rem,5.4vw,5.15rem)] tracking-[-0.04em] leading-[0.94] text-[var(--color-parchment-light)] mt-0.5 will-change-transform"
          >
            <LetterSwap3D text="Puneeth" baseDelay={0.12} active={revealed} />
          </motion.span>
          <motion.span
            style={{ x: line3X }}
            className="block font-editorial italic font-semibold text-[clamp(3.05rem,10vw,4.25rem)] lg:text-[clamp(3.9rem,5.8vw,5.55rem)] leading-[0.9] tracking-[-0.02em] text-[#E6BE60] text-glow-gold -mt-0.5 will-change-transform"
          >
            <LetterSwap3D text="Manoj Sai" baseDelay={0.22} active={revealed} />
          </motion.span>
        </motion.h1>

        {/* Concise Editorial Value Statement */}
        <motion.p
          variants={itemVariants}
          className="text-[15px] sm:text-base text-[var(--color-stone)] max-w-md font-sans font-normal leading-[1.68] tracking-[-0.005em] mb-5"
        >
          Building intelligent, secure &amp; scalable products across web, mobile, cloud, and applied AI.
        </motion.p>

        {/* Quiet Single-Line Status Indicator (no bulky box) */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.75)]" />
          <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--color-parchment)]/85">
            Open Source AI Fellow &middot; Good Health 24/7 (MedPilot)
          </span>
        </motion.div>

        {/* Restrained Luxury CTA Hierarchy: 1 Primary + 1 Secondary + 1 Quiet Link */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-3.5 justify-start lg:justify-end items-center mb-8"
        >
          <RoyalButton href="#projects" variant="primary" showArrow>
            View Projects
          </RoyalButton>

          <RoyalButton
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Puneeth_Manoj_Sai_Resume.pdf"
            variant="secondary"
          >
            <span className="inline-flex items-center gap-2">
              <span>Resume PDF</span>
              <Download size={13} className="text-[var(--color-gold)]" />
            </span>
          </RoyalButton>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1 px-1.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-parchment)]/80 hover:text-[var(--color-gold)] transition-colors border-b border-white/20 hover:border-[var(--color-gold)]"
          >
            <span>Contact</span>
            <ArrowUpRight
              size={12}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>

        {/* Clean Borderless Hairline Domain Index (zero competing pills) */}
        <motion.div
          variants={itemVariants}
          className="w-full pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-start lg:justify-end gap-x-3 gap-y-1.5"
        >
          {FOCUS_DOMAINS.map((domain, idx) => (
            <span key={domain} className="inline-flex items-center gap-3">
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[var(--color-stone)]/85 hover:text-[var(--color-gold)] transition-colors cursor-default">
                {domain}
              </span>
              {idx < FOCUS_DOMAINS.length - 1 && (
                <span className="w-1 h-1 rotate-45 bg-[var(--color-gold)]/45" />
              )}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 right-12 xl:right-20 items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="font-mono text-[9px] tracking-[0.26em] uppercase text-[var(--color-stone)]">
          Scroll
        </span>
        <ChevronDown size={13} className="text-[var(--color-gold)] animate-bounce" />
      </a>
    </section>
  );
}
