import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ChevronDown,
  Download,
  Mail,
  Layers,
  Link2,
  Cloud,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { RoyalButton, RoyalChip } from './ui/RoyalPrimitives';
import LetterSwap3D from './ui/LetterSwap3D';

export default function Hero({ revealed = true }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.35 });

  // Silky kinetic horizontal separation & depth fade as the user scrolls past Hero
  const line1X = useTransform(smoothScroll, [0, 1], [0, 28]);
  const line2X = useTransform(smoothScroll, [0, 1], [0, -24]);
  const line3X = useTransform(smoothScroll, [0, 1], [0, 18]);
  const heroCopyY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const heroFade = useTransform(smoothScroll, [0, 0.72, 1], [1, 0.85, 0.15]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 14, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const focusAreas = [
    { label: 'Full Stack', icon: <Layers size={12} /> },
    { label: 'Web3', icon: <Link2 size={12} /> },
    { label: 'Cloud', icon: <Cloud size={12} /> },
    { label: 'Cybersecurity', icon: <ShieldCheck size={12} /> },
    { label: 'AI', icon: <Sparkles size={12} /> },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full flex items-end lg:items-center justify-start lg:justify-end px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-[38vh] pb-12 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Desktop: Subtle right-side gradient keeping the 3D portrait on the left 100% clear */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.48) 60%, rgba(10,10,10,0.86) 100%)',
        }}
      />

      {/* Mobile: Keep upper portrait stage crystal clear and darken softly behind bottom copy */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.06) 28%, rgba(10,10,10,0.72) 52%, rgba(10,10,10,0.94) 100%)',
        }}
      />

      {/* Right-Half Floating Editorial Content (Lower Stage on Mobile) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={revealed ? 'visible' : 'hidden'}
        style={{ y: heroCopyY, opacity: heroFade }}
        className="w-full lg:w-[50%] lg:max-w-[590px] xl:max-w-[630px] ml-auto flex flex-col items-start text-left lg:items-end lg:text-right justify-center will-change-transform"
      >
        {/* Eyebrow Identity */}
        <motion.div variants={itemVariants} className="mb-3">
          <span className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.28em] uppercase text-[var(--color-gold)]">
            Software Development Engineer
          </span>
        </motion.div>

        {/* Main Title: Personal Greeting & Identity ("Hey, I'm Puneeth Manoj Sai") */}
        <motion.h1
          variants={itemVariants}
          className="text-[clamp(2.45rem,9vw,3.4rem)] lg:text-[clamp(3.3rem,5.4vw,5.45rem)] font-display font-bold tracking-[0.008em] leading-[0.88] mb-3.5 lg:mb-4 drop-shadow-[0_14px_30px_rgba(0,0,0,0.95)] uppercase"
        >
          <motion.span style={{ x: line1X }} className="block text-[var(--color-parchment)] will-change-transform">
            <LetterSwap3D text="Hey, I'm" baseDelay={0.05} active={revealed} />
          </motion.span>
          <motion.span style={{ x: line2X }} className="block text-[var(--color-parchment)] will-change-transform">
            <LetterSwap3D text="Puneeth" baseDelay={0.14} active={revealed} />
          </motion.span>
          <motion.span
            style={{ x: line3X }}
            className="block font-editorial italic font-semibold text-[#E8B154] text-glow-gold text-[1.06em] leading-[0.92] tracking-[-0.015em] normal-case mt-1 will-change-transform"
          >
            <LetterSwap3D text="Manoj Sai" baseDelay={0.24} active={revealed} />
          </motion.span>
        </motion.h1>

        {/* Supporting Headline */}
        <motion.h2
          variants={itemVariants}
          className="text-base sm:text-lg font-sans font-semibold tracking-[0.2em] uppercase text-[var(--color-parchment)]/95 mb-3.5"
        >
          Full-Stack <span className="font-editorial italic text-xl text-[var(--color-gold)] mx-1">×</span> Web3 <span className="text-[var(--color-gold)]">·</span> Applied AI
        </motion.h2>

        {/* Short Introduction */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-[17px] text-[var(--color-stone)] max-w-lg font-sans font-normal leading-relaxed tracking-wide mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        >
          Building intelligent, secure and scalable digital&nbsp;products.
        </motion.p>

        {/* Current Role Pill */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-burgundy-deep)]/65 backdrop-blur-sm mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse shadow-[0_0_8px_#D4AF37]" />
          <span className="text-xs font-sans font-medium tracking-wider text-[var(--color-parchment)]">
            Open Source AI Fellow — Good Health 24/7 (MedPilot)
          </span>
        </motion.div>

        {/* Requested 3 CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-3 justify-start lg:justify-end items-center mb-6 lg:mb-7"
        >
          <RoyalButton href="#projects" variant="primary" showArrow>
            View Projects
          </RoyalButton>

          <RoyalButton
            href="/resume.pdf"
            download="Puneeth_Manoj_Sai_Resume.pdf"
            variant="secondary"
          >
            <span className="inline-flex items-center gap-2">
              <span>Download Resume</span>
              <Download size={13} className="text-[var(--color-gold)]" />
            </span>
          </RoyalButton>

          <RoyalButton href="#contact" variant="secondary">
            <span className="inline-flex items-center gap-2">
              <Mail size={13} className="text-[var(--color-gold)]" />
              <span>Contact Me</span>
            </span>
          </RoyalButton>
        </motion.div>

        {/* Focus Areas Strip */}
        <motion.div
          variants={itemVariants}
          className="w-full pt-4 lg:pt-5 border-t border-[var(--color-gold)]/20 flex flex-wrap items-center justify-start lg:justify-end gap-2"
        >
          {focusAreas.map((area) => (
            <RoyalChip key={area.label} icon={area.icon} label={area.label} />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator positioned cleanly under the right column */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 right-12 xl:right-20 flex-col items-end opacity-65 hover:opacity-100 transition-opacity"
      >
        <span className="font-sans text-[10px] tracking-[0.28em] uppercase text-[var(--color-stone)] mb-1.5">
          Explore
        </span>
        <ChevronDown size={14} className="text-[var(--color-gold)] animate-bounce" />
      </a>
    </section>
  );
}
