import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, useSpring, useScroll } from 'framer-motion';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import LeftChapterRail from './components/LeftChapterRail';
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
import RoyalCursor from './components/ui/RoyalCursor';
import { SectionDivider } from './components/ui/RoyalPrimitives';
import { soundEngine } from './utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let lenisInstance = null;

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [interactiveReady, setInteractiveReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const scrollTriggersRef = useRef([]);

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.0005 });

  const handleRevealStart = useCallback(() => {
    canvasState.revealed = true;
    canvasState.breezeBoost = 1;
    setRevealed(true);
  }, []);

  const handleInteractiveReady = useCallback(() => {
    setInteractiveReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    canvasState.revealed = true;
    setRevealed(true);
    setInteractiveReady(true);
    setLoaded(true);
  }, []);

  // Global acoustic feedback & ambient room tone (resumes cleanly on first gesture)
  useEffect(() => {
    return soundEngine.initGlobalListeners();
  }, []);

  // Lenis silky smooth scroll + smooth anchor link interception
  useEffect(() => {
    if (!interactiveReady) return;

    lenisInstance = new Lenis({
      duration: 1.55,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    });

    function onLenisTick(time) {
      lenisInstance?.raf(time * 1000);
    }
    gsap.ticker.add(onLenisTick);
    gsap.ticker.lagSmoothing(0);
    lenisInstance.on('scroll', ScrollTrigger.update);

    const onAnchorClick = (e) => {
      const link = e.target?.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      e.preventDefault();
      lenisInstance?.scrollTo(targetEl, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(onLenisTick);
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, [interactiveReady]);

  // GSAP ScrollTrigger canvas choreography:
  // Sequence A plays through Hero -> About -> Skills,
  // switches cleanly inside #projects (where canvas is hidden),
  // and Sequence B plays at 100% opacity through Awards -> Contact (zero ghosting!)
  useEffect(() => {
    if (!interactiveReady) return;

    scrollTriggersRef.current.forEach((st) => st.kill());
    scrollTriggersRef.current = [];

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();

      // 1. Sequence A: Hero -> About -> Skills (until #projects covers screen)
      const tlA = gsap.timeline({
        scrollTrigger: {
          trigger: '#home',
          endTrigger: '#projects',
          start: 'top top',
          end: 'top top',
          scrub: 0.7,
          invalidateOnRefresh: true,
          onEnter: () => {
            canvasState.blend = 0;
          },
          onEnterBack: () => {
            canvasState.blend = 0;
          },
        },
      });
      tlA.to(canvasState, { frameA: 73, duration: 1, ease: 'none' });
      scrollTriggersRef.current.push(tlA.scrollTrigger);

      // 2. Hidden Switch inside #projects (no dual-character double exposure!)
      const stSwitch = ScrollTrigger.create({
        trigger: '#projects',
        start: 'top 45%',
        end: 'bottom 55%',
        onEnter: () => {
          canvasState.blend = 1;
          canvasState.frameB = 0;
        },
        onEnterBack: () => {
          canvasState.blend = 1;
        },
        onLeave: () => {
          canvasState.blend = 1;
        },
        onLeaveBack: () => {
          canvasState.blend = 0;
        },
      });
      scrollTriggersRef.current.push(stSwitch);

      // 3. Sequence B: Awards -> Experience -> Certifications -> Contact
      const tlB = gsap.timeline({
        scrollTrigger: {
          trigger: '#awards',
          endTrigger: '#contact',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.7,
          invalidateOnRefresh: true,
          onEnter: () => {
            canvasState.blend = 1;
          },
          onEnterBack: () => {
            canvasState.blend = 1;
          },
        },
      });
      tlB.fromTo(
        canvasState,
        { frameB: 0 },
        { frameB: 68, duration: 1, ease: 'none' }
      );
      scrollTriggersRef.current.push(tlB.scrollTrigger);
    });

    const refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(refreshTimeout);
      scrollTriggersRef.current.forEach((st) => st.kill());
      scrollTriggersRef.current = [];
    };
  }, [interactiveReady]);

  return (
    <>
      <CinematicCanvas />

      {!loaded && (
        <Preloader
          onRevealStart={handleRevealStart}
          onInteractiveReady={handleInteractiveReady}
          onComplete={handlePreloaderComplete}
        />
      )}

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

        {/* Adaptive Precision Royal Cursor */}
        <RoyalCursor />

        <Navbar onOpenRecruiter={() => setRecruiterOpen(true)} revealed={revealed} />
        <LeftChapterRail />

        <main>
          <Hero revealed={revealed} />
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
