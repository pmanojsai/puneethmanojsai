import { motion } from 'framer-motion';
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

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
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
      id="home"
      className="relative min-h-screen w-full flex items-center justify-end px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle right-side gradient keeping the 3D portrait on the left 100% clear */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.48) 60%, rgba(10,10,10,0.86) 100%)',
        }}
      />

      {/* Right-Half Floating Editorial Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-[50%] lg:max-w-[590px] xl:max-w-[630px] ml-auto flex flex-col items-end text-right justify-center"
      >
        {/* Name Identity */}
        <motion.div variants={itemVariants} className="mb-3">
          <span className="text-sm sm:text-base font-sans font-semibold tracking-[0.28em] uppercase text-[var(--color-gold)]">
            Puneeth Manoj Sai
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl xl:text-[4.75rem] font-display tracking-[0.02em] leading-[0.94] mb-4 drop-shadow-[0_14px_30px_rgba(0,0,0,0.95)] uppercase"
        >
          <span className="block text-[var(--color-parchment)]">
            <LetterSwap3D text="Software" />
          </span>
          <span className="block text-[var(--color-parchment)]">
            <LetterSwap3D text="Development" />
          </span>
          <span className="block text-[#E8B154] text-glow-gold">
            <LetterSwap3D text="Engineer" />
          </span>
        </motion.h1>

        {/* Supporting Headline */}
        <motion.h2
          variants={itemVariants}
          className="text-lg sm:text-xl font-sans font-semibold tracking-[0.2em] uppercase text-[var(--color-parchment)]/95 mb-4"
        >
          Full-Stack <span className="text-[var(--color-gold)]">×</span> Web3 Developer
        </motion.h2>

        {/* Short Introduction */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-[var(--color-stone)] max-w-md font-sans font-normal leading-relaxed tracking-wide mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        >
          Building intelligent, secure and scalable digital products.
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
          className="flex flex-wrap gap-3 justify-end items-center mb-7"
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
          className="w-full pt-5 border-t border-[var(--color-gold)]/20 flex flex-wrap items-center justify-end gap-2"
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
