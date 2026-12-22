import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AnimatedTreeEngine } from './AnimatedTreeEngine';
import { soundEngine } from '../utils/soundEngine';

export default function Preloader({ onRevealStart, onInteractiveReady, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const onRevealStartRef = useRef(onRevealStart);
  const onInteractiveReadyRef = useRef(onInteractiveReady);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);
  const openingTriggeredRef = useRef(false);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onInteractiveReadyRef.current = onInteractiveReady;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onInteractiveReady, onComplete]);

  const triggerOpen = useCallback(() => {
    if (openingTriggeredRef.current) return;
    openingTriggeredRef.current = true;
    window.scrollTo(0, 0);
    setIsOpening(true);
    engineRef.current?.triggerLeafShower();
    soundEngine.playTransitionReveal();

    // Start Hero typography & portrait reveal immediately behind the clearing veil
    onRevealStartRef.current?.();

    // Enable scrolling & smooth scroll once backdrop veil has cleared
    setTimeout(() => {
      document.body.style.overflow = '';
      onInteractiveReadyRef.current?.();
    }, 980);

    // Unmount Preloader leaf-shower canvas cleanly once poured leaves exit bottom edge
    setTimeout(() => {
      onCompleteRef.current?.();
    }, 2350);
  }, []);

  // Lock background scroll while the entrance curtain is closed
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Real-Time Animated Tree, Swaying Golden Foliage & Wind-Wake Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const engine = new AnimatedTreeEngine();
    engineRef.current = engine;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      engine.init(canvas.width, canvas.height, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId;
    let lastTime = performance.now();
    const render = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      engine.draw(ctx, canvas.width, canvas.height, dt, now / 1000);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Asset Preloader + Smooth Liquid-Gold Fill Choreography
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

    const startTime = performance.now();
    const MIN_DURATION = 1550;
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
            setReady(true);
          }, 180);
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

  // Wait for Scroll / Swipe / Key / Click once loaded to part the curtains
  useEffect(() => {
    if (!ready || isOpening) return;

    const onWheel = (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 4) {
        triggerOpen();
      }
    };

    const onTouchStart = (e) => {
      if (e.touches?.[0]) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (touchStartYRef.current === null || !e.touches?.[0]) return;
      const delta = touchStartYRef.current - e.touches[0].clientY;
      if (Math.abs(delta) > 8) {
        triggerOpen();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        triggerOpen();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [ready, isOpening, triggerOpen]);

  return (
    <div
      onClick={() => ready && triggerOpen()}
      style={{ touchAction: isOpening ? 'auto' : 'none' }}
      className={`fixed inset-0 z-[99980] overflow-hidden select-none ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto'
      } ${ready && !isOpening ? 'cursor-pointer' : ''}`}
      aria-label="Loading portfolio"
    >
      {/* Unified Obsidian Veil — clears cleanly onto Home once the passing tree settles out of frame */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[#070707] will-change-[opacity]"
      />

      {/* Animated Tree & Falling Leaf Cascade Layer (stays visible pouring over Home Page!) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[5]"
      />

      {/* Center Atmospheric Glow */}
      <motion.div
        animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.13) 0%, rgba(125, 21, 44, 0.16) 28%, transparent 64%)',
        }}
      />

      {/* Center-Only Fill Typography -> dissolves gently downward into the leaf cascade */}
      <motion.div
        animate={
          isOpening
            ? { opacity: 0, y: 26, filter: 'blur(8px)' }
            : { opacity: 1, y: 0, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Clean Studio Edition Crest */}
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[var(--color-gold)]/55" />
          <span className="font-mono text-[10px] font-medium tracking-[0.38em] uppercase text-[var(--color-gold)]/90">
            PMS · EDITION 2026
          </span>
          <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[var(--color-gold)]/55" />
        </div>

        {/* Liquid Gold Filling Name (Clean No-Box Clip Rendering) */}
        <div className="relative inline-block">
          <span
            aria-hidden="true"
            className="block font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.015em] leading-[0.9] uppercase select-none"
            style={{
              color: 'rgba(212, 175, 55, 0.08)',
              WebkitTextStroke: '1px rgba(212, 175, 55, 0.38)',
            }}
          >
            PUNEETH
            <br />
            MANOJ SAI
          </span>

          <span
            className="absolute inset-0 block font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.015em] leading-[0.9] uppercase select-none"
            style={{
              background: 'linear-gradient(180deg, #FFF8E7 0%, #E8B85A 48%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              clipPath: `inset(${100 - progress}% 0 0 0)`,
              transition: 'clip-path 0.06s linear',
            }}
          >
            PUNEETH
            <br />
            MANOJ SAI
          </span>
        </div>

        {/* Minimalist Counter -> Scroll to Enter Invitation */}
        <div className="mt-8 min-h-[3.25rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!ready ? (
              <motion.div
                key="loading-counter"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="flex items-center gap-3"
              >
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[var(--color-gold)]/70" />
                <span className="font-mono text-xs sm:text-sm font-medium tracking-[0.28em] tabular-nums text-[var(--color-gold)]">
                  {String(progress).padStart(2, '0')}%
                </span>
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[var(--color-gold)]/70" />
              </motion.div>
            ) : (
              <motion.button
                key="scroll-prompt"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerOpen();
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[var(--color-gold)]/70 group-hover:w-12 transition-all duration-500" />
                  <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-[var(--color-parchment)] group-hover:text-[var(--color-gold)] transition-colors">
                    Scroll to Enter
                  </span>
                  <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[var(--color-gold)]/70 group-hover:w-12 transition-all duration-500" />
                </div>

                {/* Animated Golden Scroll Drop Indicator */}
                <div className="flex flex-col items-center">
                  <span className="w-[1px] h-5 bg-gradient-to-b from-[var(--color-gold)] to-transparent animate-pulse" />
                  <ChevronDown
                    size={15}
                    className="text-[var(--color-gold)] -mt-1.5 animate-bounce"
                  />
                </div>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
