import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LetterSwap3D({
  text,
  className = '',
  hover = true,
  baseDelay = 0,
  active = true,
}) {
  const [hoveredKey, setHoveredKey] = useState(null);
  const words = text.split(' ');
  let globalIdx = 0;

  return (
    <span
      aria-label={text}
      className={`inline-flex flex-wrap justify-start lg:justify-end gap-x-[0.26em] perspective-[900px] ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} aria-hidden="true" className="inline-flex flex-nowrap whitespace-nowrap">
          {word.split('').map((char, cIdx) => {
            const index = globalIdx++;
            const key = `${wIdx}-${cIdx}`;
            const isHovered = hoveredKey === key;

            return (
              <motion.span
                key={key}
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={
                  active
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 18, filter: 'blur(8px)' }
                }
                transition={{
                  duration: 0.72,
                  delay: baseDelay + index * 0.028,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => hover && setHoveredKey(key)}
                onMouseLeave={() => hover && setHoveredKey(null)}
                whileHover={
                  hover
                    ? {
                      y: -3,
                      rotateX: 360,
                      color: '#E8B154',
                      textShadow: '0 0 22px rgba(212, 175, 55, 0.65)',
                      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    }
                    : undefined
                }
                className="inline-block relative transform-style-3d cursor-default will-change-transform"
              >
                <span className="inline-block">{char}</span>

                {/* Micro Ember Particle Erosion on Hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0.9, y: 0, x: 0, scale: 1 }}
                      animate={{ opacity: 0, y: -22, x: (index % 2 === 0 ? 1 : -1) * 7, scale: 0.2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute -top-1 left-1/2 w-1.5 h-1.5 rounded-full bg-[#FFF3D1] shadow-[0_0_10px_#D4AF37]"
                    />
                  )}
                </AnimatePresence>
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
