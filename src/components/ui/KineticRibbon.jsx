import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const TICKER_ITEMS = [
  'OPEN TO PAID INTERNSHIPS & CONTRACTS',
  'REMOTE & HYDERABAD, IN',
  'FULL-STACK × REACT NATIVE × APPLIED AI × WEB3',
  'AWS SAA CERTIFIED',
  'PATENT & PUBLISHED PAPER (2026)',
];

/**
 * Refined Royal Editorial Interlude:
 * Stays cleanly inside the right column so the 3D portrait and
 * LeftChapterRail are NEVER clipped, covered, or interrupted.
 */
export default function KineticRibbon() {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.35,
  });

  const yearShift = useTransform(smoothProgress, [0, 1], [-22, 22]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full py-10 sm:py-14 px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 overflow-hidden select-none"
    >
      {/* Keep right-half readability consistent without chopping the 3D portrait */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.85) 100%)',
        }}
      />

      <div className="w-full lg:w-[48%] lg:max-w-[580px] xl:max-w-[620px] ml-auto relative z-10">
        {/* Top subtle Swiss metadata */}
        <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.22em] uppercase text-[var(--color-gold)]/75 mb-3">
          <span className="inline-flex items-center gap-2">
            <span className="w-1 h-1 rotate-45 bg-[var(--color-gold)]" />
            <span>B.Tech CSIT &middot; KL University</span>
          </span>
          <span>17.3850&deg; N &middot; 78.4867&deg; E</span>
        </div>

        {/* Hairline framed luxury editorial statement */}
        <div className="relative border-y border-[var(--color-gold)]/28 py-5 sm:py-6 overflow-hidden">
          <motion.div
            style={{ x: yearShift }}
            className="flex items-baseline justify-between gap-4 will-change-transform px-1"
          >
            <span
              className="font-display font-bold text-[clamp(2.4rem,5vw,3.9rem)] leading-none tracking-[0.02em] uppercase text-transparent"
              style={{ WebkitTextStroke: '1px rgba(212,175,55,0.58)' }}
            >
              EST. 2023
            </span>
            <span className="font-editorial italic text-[clamp(2.1rem,4.5vw,3.4rem)] leading-none text-[var(--color-gold)]/90">
              Class of &rsquo;27
            </span>
          </motion.div>

          {/* Ultra-refined translucent hairline marquee strip (zero hazard tape) */}
          <div
            className="mt-4 pt-3 border-t border-white/[0.08] overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="flex items-center w-max animate-marquee-ribbon">
              {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-5 pr-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-parchment)]/75 whitespace-nowrap"
                >
                  <span>{text}</span>
                  <span className="w-1 h-1 rotate-45 bg-[var(--color-gold)]/65 flex-shrink-0" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom quiet coordinate note */}
        <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--color-stone)]/80 mt-3">
          <span>IST (UTC+05:30)</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    </div>
  );
}
