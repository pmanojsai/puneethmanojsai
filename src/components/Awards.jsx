import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { awardsData } from '../data/awards';
import { KineticHeading, KineticText } from './ui/ScrollTypography';
import { soundEngine } from '../utils/soundEngine';

const SILK_EASE = [0.22, 1, 0.36, 1];

/**
 * Interactive physically-shaded real antique 24K gold medal with
 * buttery pointer-driven 3D tilt, moving specular light sheen, and grounded glow.
 */
function RealGoldMedal({ award }) {
  const wrapRef = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(mx, [0, 1], [-18, 18]), { stiffness: 260, damping: 22 });
  const rotateX = useSpring(useTransform(my, [0, 1], [16, -16]), { stiffness: 260, damping: 22 });
  const sheenX = useTransform(mx, [0, 1], ['-60%', '140%']);
  const sheenOpacity = useMotionValue(0);
  const smoothSheenOpacity = useSpring(sheenOpacity, { stiffness: 220, damping: 26 });

  const handleMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / Math.max(1, rect.width));
    my.set((e.clientY - rect.top) / Math.max(1, rect.height));
    sheenOpacity.set(0.52);
  };

  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    sheenOpacity.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 900 }}
      className="relative w-32 h-32 sm:w-36 sm:h-36 flex-shrink-0 flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
    >
      {/* Warm physical museum rim halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full blur-2xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(90,14,30,0.26) 50%, transparent 78%)',
        }}
      />

      {/* Tilting Real 24K Gold Medal */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-center justify-center will-change-transform"
      >
        <img
          src={award.image}
          alt={`${award.title} gold medal`}
          draggable={false}
          className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.8)]"
        />

        {/* Dynamic moving specular catchlight clipped cleanly to circular medal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10%] rounded-full overflow-hidden"
        >
          <motion.div
            style={{
              opacity: smoothSheenOpacity,
              background:
                'linear-gradient(115deg, transparent 22%, rgba(255,244,210,0.55) 50%, transparent 78%)',
              x: sheenX,
            }}
            className="w-full h-full will-change-transform"
          />
        </div>
      </motion.div>

      {/* Engraved plaque caption under medal */}
      <div className="pointer-events-none absolute -bottom-3.5 inset-x-0 flex justify-center">
        <span className="px-2 py-0.5 bg-[#0C090A]/92 border border-[var(--color-gold)]/35 font-mono text-[8px] font-semibold tracking-[0.2em] text-[var(--color-gold)] uppercase whitespace-nowrap shadow-md">
          {award.code}
        </span>
      </div>
    </div>
  );
}

export default function Awards() {
  const [activeIdx, setActiveIdx] = useState(0);
  const ledgerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ledgerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const railScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const selectIndex = (idx) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    soundEngine.playTick?.();
  };

  return (
    <section
      id="awards"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-44 sm:pt-48 pb-16 lg:py-24 overflow-hidden"
    >
      {/* Clean gradient keeping the 3D character portrait completely unobstructed on the left */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 40%, rgba(10,10,10,0.48) 55%, rgba(10,10,10,0.92) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.08) 0%, rgba(10,10,10,0.78) 28%, rgba(10,10,10,0.94) 52%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.78, ease: SILK_EASE }}
        className="w-full lg:w-[56%] lg:max-w-[740px] xl:max-w-[780px] ml-auto relative z-10"
      >
        {/* Minimal Editorial Section Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-6 bg-[var(--color-gold)]/75" />
            <span className="eyebrow">05 · Accolades</span>
          </div>

          <KineticHeading
            primary="Honours &"
            accent="Awards"
            inline
            align="left"
            className="font-display text-3xl sm:text-5xl xl:text-[3.35rem] leading-[0.92] tracking-[-0.02em] mb-2.5"
          />

          <KineticText parallax={5}>
            <p className="font-editorial italic text-base sm:text-lg text-[var(--color-parchment)]/78 leading-snug max-w-xl">
              Intellectual property, peer-reviewed research, and institutional distinctions.
            </p>
          </KineticText>
        </div>

        {/* Executive Micro-Ledger Summary Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 mb-1 border-b border-[var(--color-gold)]/32 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--color-stone)] select-none">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              <strong className="text-[var(--color-parchment)]">01</strong> Patent
            </span>
            <span className="text-[var(--color-gold)]/40">/</span>
            <span>
              <strong className="text-[var(--color-parchment)]">01</strong> Published Paper
            </span>
            <span className="text-[var(--color-gold)]/40">/</span>
            <span>
              <strong className="text-[var(--color-parchment)]">02</strong> Gold Distinctions
            </span>
          </div>

          <span className="text-[var(--color-gold)] tabular-nums">
            0{activeIdx + 1} &mdash; 0{awardsData.length}
          </span>
        </div>

        {/* Full-Width Architectural Exhibition Ledger */}
        <div ref={ledgerRef} className="relative pl-5 sm:pl-6">
          {/* Live Scroll-Driven Hairline Gold Progress Rail */}
          <div aria-hidden="true" className="absolute top-0 left-0 w-[1px] h-full bg-white/10" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: railScale }}
            className="absolute top-0 left-0 origin-top w-[1.5px] h-full bg-gradient-to-b from-[var(--color-gold)] via-[#E6C667] to-[var(--color-burgundy-bright)] shadow-[0_0_10px_rgba(212,175,55,0.45)] will-change-transform"
          />

          <div className="divide-y divide-white/[0.1] border-b border-white/[0.1]">
            {awardsData.map((award, idx) => {
              const active = idx === activeIdx;

              return (
                <article
                  key={award.id}
                  onMouseEnter={() => selectIndex(idx)}
                  className="relative group"
                >
                  {/* Silky Velvet-Gold Active Backdrop */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 inset-y-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(90,14,30,0.36) 0%, rgba(20,11,14,0.62) 60%, rgba(10,10,10,0) 100%)',
                    }}
                  />

                  {/* Top Hairline Gold Accent Glide */}
                  {active && (
                    <motion.div
                      layoutId="award-top-beam"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[1px] left-0 right-0 h-[1.5px] bg-gradient-to-r from-[var(--color-gold)] via-[#F6E7C1] to-transparent shadow-[0_0_12px_rgba(212,175,55,0.55)]"
                    />
                  )}

                  {/* Row Header Trigger — single clean line across desktop */}
                  <button
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-expanded={active}
                    className="relative z-10 w-full py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none select-none"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] tabular-nums flex-shrink-0 transition-colors duration-300 ${
                          active ? 'text-[var(--color-gold)]' : 'text-[var(--color-stone)]/55'
                        }`}
                      >
                        /{award.index}
                      </span>

                      <h3
                        className={`font-display font-semibold text-lg sm:text-[1.32rem] xl:text-[1.48rem] leading-[1.05] tracking-[-0.02em] whitespace-normal sm:whitespace-nowrap transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active
                            ? 'text-[var(--color-parchment-light)] translate-x-1'
                            : 'text-[var(--color-parchment)]/62 group-hover:text-[var(--color-parchment)]'
                        }`}
                      >
                        {award.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-3.5 flex-shrink-0">
                      <span
                        className={`hidden md:inline font-mono text-[10px] uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 ${
                          active ? 'text-[var(--color-gold)]' : 'text-[var(--color-stone)]/50'
                        }`}
                      >
                        {award.shortLabel}
                      </span>

                      <span
                        className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
                          active ? 'text-[var(--color-parchment)]' : 'text-[var(--color-stone)]/60'
                        }`}
                      >
                        {award.year}
                      </span>

                      <ArrowUpRight
                        size={15}
                        className={`transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active
                            ? 'text-[var(--color-gold)] rotate-45 translate-x-0.5'
                            : 'text-[var(--color-stone)]/45 group-hover:text-[var(--color-gold)]'
                        }`}
                      />
                    </div>
                  </button>

                  {/* Unfolding Exhibition Plaque with REAL Sculpted Gold Medal */}
                  <div
                    className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-1 pb-7 pl-8 sm:pl-10 pr-3 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="space-y-2.5 max-w-[460px]">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
                            <CheckCircle2 size={11} className="text-[var(--color-gold)]" />
                            <span>{award.organization}</span>
                          </span>

                          <p className="text-[13px] sm:text-[13.5px] font-sans text-[var(--color-parchment)]/82 leading-[1.64]">
                            {award.desc}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                            {award.highlights.map((hl, hIdx) => (
                              <span key={hl} className="inline-flex items-center gap-3">
                                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-stone)]">
                                  {hl}
                                </span>
                                {hIdx < award.highlights.length - 1 && (
                                  <span className="w-1 h-1 rotate-45 bg-[var(--color-gold)]/55" />
                                )}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Real Physical 24K Antique Gold Medal */}
                        <div className="self-start sm:self-center pb-2">
                          <RealGoldMedal award={award} />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
