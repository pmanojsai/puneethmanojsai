import { motion } from 'framer-motion';

export default function LetterSwap3D({ text, className = '', hover = true }) {
  const letters = text.split('');

  return (
    <span className={`inline-flex overflow-hidden perspective-[800px] ${className}`}>
      {letters.map((char, index) => {
        if (char === ' ') {
          return (
            <span key={index} className="inline-block w-[0.28em]">
              &nbsp;
            </span>
          );
        }
        return (
          <motion.span
            key={index}
            className="inline-block relative transform-style-3d cursor-default"
            whileHover={
              hover
                ? {
                    rotateX: 360,
                    color: '#D4AF37',
                    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  }
                : undefined
            }
          >
            <span className="inline-block">{char}</span>
          </motion.span>
        );
      })}
    </span>
  );
}
