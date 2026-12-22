import { useState } from 'react';
import { motion } from 'framer-motion';

export default function InteractiveTechSystem({ items, onItemHover, className = '' }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className={`relative flex flex-wrap gap-2 perspective-[1000px] ${className}`}>
      {items.map((item, idx) => {
        const isHovered = hoveredIdx === idx;
        const name = typeof item === 'string' ? item : item.name;
        const spec = typeof item === 'object' ? item.spec : `0${idx + 1}`;

        return (
          <motion.div
            key={name}
            onMouseEnter={() => {
              setHoveredIdx(idx);
              onItemHover?.(name);
            }}
            onMouseLeave={() => {
              setHoveredIdx(null);
              onItemHover?.(null);
            }}
            whileHover={{
              y: -3,
              scale: 1.04,
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="relative group/chip transform-style-3d select-none rounded-sm"
          >
            <div
              className={`relative px-3 py-1.5 rounded-sm transition-all duration-300 border flex items-center gap-2 ${
                isHovered
                  ? 'bg-gradient-to-r from-[var(--color-burgundy)]/85 via-[#2B0810] to-[var(--color-obsidian)] border-[var(--color-gold)] shadow-[0_6px_18px_rgba(212,175,55,0.22)]'
                  : 'bg-[var(--color-obsidian)]/85 border-[var(--color-gold)]/22 hover:border-[var(--color-gold)]/55'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rotate-45 transition-all duration-300 ${
                  isHovered
                    ? 'bg-[var(--color-gold)] shadow-[0_0_8px_#D4AF37]'
                    : 'bg-[var(--color-gold)]/45'
                }`}
              />
              <span
                className={`font-sans text-[11px] tracking-wide transition-colors duration-200 ${
                  isHovered ? 'text-[var(--color-parchment-light)] font-medium' : 'text-[var(--color-parchment)]/85'
                }`}
              >
                {name}
              </span>
              <span className="text-[9px] font-mono text-[var(--color-gold)]/55">
                {spec}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
