import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, useMotionValue, useSpring, useScroll } from 'framer-motion';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import CinematicCanvas from './components/CinematicCanvas';
import { canvasState } from './components/canvasState';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Awards from './components/Awards';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import RecruiterModal from './components/RecruiterModal';
import { SectionDivider } from './components/ui/RoyalPrimitives';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const scrollTriggersRef = useRef([]);

  // Smooth zero-re-render custom cursor via MotionValues
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorScale = useSpring(1, { damping: 22, stiffness: 380, mass: 0.15 });
  const smoothX = useSpring(cursorX, { damping: 24, stiffness: 450, mass: 0.12 });
  const smoothY = useSpring(cursorY, { damping: 24, stiffness: 450, mass: 0.12 });

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  // Custom cursor tracking (pointer: fine desktop only)
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    if (finePointer.matches) {
      document.documentElement.classList.add('custom-cursor-active');
    }

    const onMove = (e) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };

    const onOver = (e) => {
      const el = e.target;
      const interactive =
        el?.tagName === 'A' ||
        el?.tagName === 'BUTTON' ||
        el?.tagName === 'INPUT' ||
        el?.tagName === 'TEXTAREA' ||
        !!el?.closest?.('a') ||
        !!el?.closest?.('button') ||
        !!el?.closest?.('[role="button"]');
      cursorScale.set(interactive ? 1.85 : 1);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [cursorX, cursorY, cursorScale]);

  // Lenis smooth scroll
  useEffect(() => {
    if (!loaded) return;

    lenisInstance = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
    });

    function onLenisTick(time) {
      lenisInstance?.raf(time * 1000);
    }
    gsap.ticker.add(onLenisTick);
    gsap.ticker.lagSmoothing(0);
    lenisInstance.on('scroll', ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(onLenisTick);
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, [loaded]);

  // GSAP ScrollTrigger canvas choreography
  useEffect(() => {
    if (!loaded) return;

    scrollTriggersRef.current.forEach((st) => st.kill());
    scrollTriggersRef.current = [];

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#app-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        },
      });

      scrollTriggersRef.current.push(tl.scrollTrigger);

      // Hero -> About -> Skills -> Projects -> Awards -> Experience -> Certifications -> Contact
      tl.to(canvasState, { frameA: 22, blend: 0, duration: 1, ease: 'none' });
      tl.to(canvasState, { frameA: 46, blend: 0, duration: 1, ease: 'none' });
      tl.to(canvasState, { frameA: 73, blend: 0, duration: 1, ease: 'none' });
      tl.to(canvasState, { blend: 1, frameB: 16, duration: 1, ease: 'none' });
      tl.to(canvasState, { frameB: 34, blend: 1, duration: 1, ease: 'none' });
      tl.to(canvasState, { frameB: 52, blend: 1, duration: 1, ease: 'none' });
      tl.to(canvasState, { frameB: 68, blend: 1, duration: 1, ease: 'none' });
    });

    const refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(refreshTimeout);
      scrollTriggersRef.current.forEach((st) => st.kill());
      scrollTriggersRef.current = [];
    };
  }, [loaded]);

  return (
    <>
      <CinematicCanvas />

      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      <div
        id="app-container"
        className="relative w-full text-[var(--color-parchment)] font-sans"
      >
        {/* Top Hairline Gold Scroll Progress */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[var(--color-burgundy-bright)] via-[var(--color-gold)] to-[var(--color-parchment)] shadow-[0_0_10px_rgba(212,175,55,0.65)]"
          style={{ scaleX: scaleProgress }}
        />

        {/* Royal Film Grain Overlay */}
        <div className="cinematic-noise" />

        {/* Custom Royal Cursor (Desktop fine pointer only) */}
        <motion.div
          aria-hidden="true"
          className="hidden md:block fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none border border-[var(--color-gold)]/70 bg-[var(--color-gold)]/10 shadow-[0_0_14px_rgba(212,175,55,0.3)]"
          style={{
            zIndex: 99999,
            x: smoothX,
            y: smoothY,
            scale: cursorScale,
          }}
        />

        <Navbar onOpenRecruiter={() => setRecruiterOpen(true)} />

        <main>
          <Hero />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="I" />
            </div>
          </div>
          <About onOpenRecruiter={() => setRecruiterOpen(true)} />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="II" />
            </div>
          </div>
          <Skills />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="III" />
            </div>
          </div>
          <Projects />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="IV" />
            </div>
          </div>
          <Awards />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="V" />
            </div>
          </div>
          <Experience />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="VI" />
            </div>
          </div>
          <Certifications />
          <div className="px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20">
            <div className="lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto">
              <SectionDivider numeral="VII" />
            </div>
          </div>
          <Contact onOpenRecruiter={() => setRecruiterOpen(true)} />
        </main>

        <RecruiterModal
          isOpen={recruiterOpen}
          onClose={() => setRecruiterOpen(false)}
        />
      </div>
    </>
  );
}
