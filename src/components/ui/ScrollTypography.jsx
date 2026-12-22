import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';

const SILK_EASE = [0.22, 1, 0.36, 1];
const SCROLL_SPRING = { stiffness: 76, damping: 24, mass: 0.35 };

/**
 * Architectural kinetic heading with non-clipped entrance (observed on the static wrapper so it
 * can never remain trapped at opacity: 0) and continuous spring-damped scroll counter-glide.
 */
export function KineticHeading({
  primary,
  accent,
  align = 'right',
  as = 'h2',
  className = '',
  primaryClassName = 'text-[var(--color-parchment)]',
  accentClassName = 'font-editorial font-semibold italic text-[#E8B154] text-[1.16em] tracking-[-0.015em]',
  inline = false,
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const dir = align === 'left' ? 1 : -1;

  // Silky opposing horizontal + gentle vertical parallax while scrolling
  const primaryX = useTransform(smoothProgress, [0, 1], [12 * dir, -12 * dir]);
  const accentX = useTransform(smoothProgress, [0, 1], [-10 * dir, 10 * dir]);
  const primaryY = useTransform(smoothProgress, [0, 1], [7, -7]);
  const accentY = useTransform(smoothProgress, [0, 1], [12, -12]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={`overflow-visible ${className}`}>
      <span className="block py-0.5">
        <motion.span
          initial={{ y: 14, opacity: 0.55 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 14, opacity: 0.55 }}
          transition={{ duration: 0.85, ease: SILK_EASE }}
          className="inline-block will-change-transform"
        >
          <motion.span style={{ x: primaryX, y: primaryY }} className={`inline-block ${primaryClassName}`}>
            {primary}
          </motion.span>
          {inline && accent && (
            <>
              {' '}
              <motion.span style={{ x: accentX, y: accentY }} className={`inline-block ${accentClassName}`}>
                {accent}
              </motion.span>
            </>
          )}
        </motion.span>
      </span>

      {!inline && accent && (
        <span className="block py-0.5">
          <motion.span
            initial={{ y: 16, opacity: 0.55 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 16, opacity: 0.55 }}
            transition={{ duration: 0.9, delay: 0.08, ease: SILK_EASE }}
            className="inline-block will-change-transform"
          >
            <motion.span style={{ x: accentX, y: accentY }} className={`inline-block ${accentClassName}`}>
              {accent}
            </motion.span>
          </motion.span>
        </span>
      )}
    </Tag>
  );
}

/**
 * Scroll-scrubbed gentle elevation & clarity glide for subtitles and narrative copy.
 */
export function KineticText({ children, className = '', delay = 0.06, parallax = 10 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [parallax, -parallax]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.5, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 12 }}
      transition={{ duration: 0.8, delay, ease: SILK_EASE }}
      className="will-change-transform"
    >
      <motion.div style={{ y }} className={className}>
        {children}
      </motion.div>
    </motion.div>
  );
}
