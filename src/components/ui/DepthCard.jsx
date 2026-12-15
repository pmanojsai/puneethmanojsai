import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CornerBrackets } from './RoyalPrimitives';

export default function DepthCard({
  children,
  className = '',
  maxRotation = 10,
  glareOpacity = 0.22,
  showBrackets = true,
  bracketVariant = 'architectural',
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 22, stiffness: 260, mass: 0.25 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxRotation, -maxRotation]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxRotation, maxRotation]), springConfig);

  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), springConfig);
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className={`relative group ${className}`}
      onClick={onClick}
      {...props}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full rounded-sm transition-shadow duration-500"
      >
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full rounded-sm overflow-hidden royal-card"
        >
          {showBrackets && <CornerBrackets variant={bracketVariant} size={16} inset={8} />}

          {/* Dynamic Specular Lighting Layer */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: isHovered ? glareOpacity : 0,
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x}% ${y}%, rgba(246, 231, 193, 0.35) 0%, rgba(212, 175, 55, 0.14) 32%, transparent 70%)`
              ),
              mixBlendMode: 'screen',
            }}
          />

          {/* Subtle burgundy inner glow on hover */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: 'radial-gradient(circle at 80% 15%, rgba(90, 14, 30, 0.42), transparent 65%)',
            }}
          />

          {/* Main Content with 3D Z-Depth Separation */}
          <div
            style={{
              transform: isHovered ? 'translateZ(18px)' : 'translateZ(0px)',
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 w-full h-full"
          >
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
