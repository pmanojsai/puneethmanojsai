import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let loadedAssets = 0;
    const urls = [];

    for (let i = 1; i <= 12; i++) {
      urls.push(`/pic/ezgif-1c8e53b2e1acb458-jpg/ezgif-frame-${String(i).padStart(3, '0')}.jpg`);
      urls.push(`/pic/ezgif-1186f1d6b5d633e8-jpg/ezgif-frame-${String(i).padStart(3, '0')}.jpg`);
    }

    let targetPct = 0;

    const onAssetStep = () => {
      loadedAssets++;
      const assetPct = Math.round((loadedAssets / urls.length) * 100);
      targetPct = Math.max(targetPct, assetPct);
    };

    urls.forEach((url) => {
      const img = new Image();
      img.onload = onAssetStep;
      img.onerror = onAssetStep;
      img.src = url;
    });

    // Smooth visual fill progress that guarantees reaching 100% gracefully
    const startTime = performance.now();
    const MIN_DURATION = 1450;
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const timePct = Math.min(100, (elapsed / MIN_DURATION) * 100);
      const effectiveTarget = Math.max(timePct, Math.min(targetPct, timePct + 15));

      setProgress((prev) => {
        const next = Math.min(100, Math.max(prev, Math.round(effectiveTarget)));
        if (next >= 100 && !completedRef.current) {
          completedRef.current = true;
          setTimeout(() => {
            setIsOpening(true);
            setTimeout(() => {
              onCompleteRef.current?.();
            }, 720);
          }, 220);
        }
        return next;
      });

      if (!completedRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[99999] overflow-hidden select-none pointer-events-auto"
      aria-label="Loading portfolio"
    >
      {/* Top Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={isOpening ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#0A0A0A] border-b border-[var(--color-gold)]/20"
      />

      {/* Bottom Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={isOpening ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0A0A0A] border-t border-[var(--color-gold)]/20"
      />

      {/* Warm subtle ambient light centered behind the name */}
      <motion.div
        animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.12) 0%, rgba(90, 14, 30, 0.14) 28%, transparent 62%)',
        }}
      />

      {/* Center-Only Fill Typography (Nothing else on screen) */}
      <motion.div
        animate={
          isOpening
            ? { opacity: 0, scale: 1.05 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="relative inline-block">
          {/* Base Hollow / Dim Gold Silhouette */}
          <span
            aria-hidden="true"
            className="block font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.02em] leading-[0.95] uppercase select-none"
            style={{
              color: 'rgba(212, 175, 55, 0.08)',
              WebkitTextStroke: '1px rgba(212, 175, 55, 0.38)',
            }}
          >
            PUNEETH
            <br />
            MANOJ SAI
          </span>

          {/* Liquid Gold Fill Layer (clips smoothly from bottom to top / left to right) */}
          <span
            className="absolute inset-0 block font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.02em] leading-[0.95] uppercase select-none drop-shadow-[0_0_28px_rgba(212,175,55,0.35)]"
            style={{
              background: 'linear-gradient(180deg, #FFF3D1 0%, #E8B85A 48%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              clipPath: `inset(${100 - progress}% 0 0 0)`,
              transition: 'clip-path 0.08s linear',
            }}
          >
            PUNEETH
            <br />
            MANOJ SAI
          </span>
        </div>

        {/* Minimal Percentage Readout right below centered name */}
        <div className="mt-6 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[var(--color-gold)]/60" />
          <span className="font-sans text-xs sm:text-sm font-semibold tracking-[0.3em] text-[var(--color-gold)]">
            {String(progress).padStart(2, '0')}%
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[var(--color-gold)]/60" />
        </div>
      </motion.div>
    </div>
  );
}
