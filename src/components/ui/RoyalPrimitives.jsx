import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';
import { KineticHeading, KineticText } from './ScrollTypography';

/**
 * Ornamental antique-gold corner brackets matching the royal editorial design.
 * Supports "architectural" (clean L-brackets with precision ticks) and
 * "filigree" (ornate corner flourishes for hero/featured frames).
 */
export function CornerBrackets({
  variant = 'architectural',
  size = 18,
  inset = 0,
  className = '',
  hoverExpand = true,
}) {
  const offsetStyle = { inset: `${inset}px` };

  if (variant === 'filigree') {
    const cornerSvg = (rotation) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        style={{ transform: `rotate(${rotation}deg)` }}
        className="text-[var(--color-gold)] transition-transform duration-500"
        aria-hidden="true"
      >
        <path
          d="M1.5 26V6.5C1.5 3.73858 3.73858 1.5 6.5 1.5H26"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />
        <path
          d="M5.5 20V8.5C5.5 6.84315 6.84315 5.5 8.5 5.5H20"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.45"
        />
        <path
          d="M1.5 1.5L7.5 7.5"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.6"
        />
        {/* Delicate Gilded Leaf-Tip Finial */}
        <path
          d="M6.2 6.2C9 6 10.6 7.4 10.8 10.8C7.4 10.6 6 9 6.2 6.2Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
      </svg>
    );

    return (
      <div
        style={offsetStyle}
        className={`pointer-events-none absolute z-20 ${className}`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-0 left-0 transition-transform duration-500 ${
            hoverExpand ? 'group-hover:-translate-x-0.5 group-hover:-translate-y-0.5' : ''
          }`}
        >
          {cornerSvg(0)}
        </span>
        <span
          className={`absolute top-0 right-0 transition-transform duration-500 ${
            hoverExpand ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5' : ''
          }`}
        >
          {cornerSvg(90)}
        </span>
        <span
          className={`absolute bottom-0 right-0 transition-transform duration-500 ${
            hoverExpand ? 'group-hover:translate-x-0.5 group-hover:translate-y-0.5' : ''
          }`}
        >
          {cornerSvg(180)}
        </span>
        <span
          className={`absolute bottom-0 left-0 transition-transform duration-500 ${
            hoverExpand ? 'group-hover:-translate-x-0.5 group-hover:translate-y-0.5' : ''
          }`}
        >
          {cornerSvg(270)}
        </span>
      </div>
    );
  }

  // Architectural precision brackets
  const dim = { width: `${size}px`, height: `${size}px` };
  return (
    <div
      style={offsetStyle}
      className={`pointer-events-none absolute z-20 ${className}`}
      aria-hidden="true"
    >
      {/* Top-Left */}
      <span
        style={dim}
        className={`absolute top-0 left-0 border-t-[1.5px] border-l-[1.5px] border-[var(--color-gold)]/70 group-hover:border-[var(--color-gold)] transition-all duration-500 ${
          hoverExpand ? 'group-hover:-translate-x-0.5 group-hover:-translate-y-0.5' : ''
        }`}
      />
      {/* Top-Right */}
      <span
        style={dim}
        className={`absolute top-0 right-0 border-t-[1.5px] border-r-[1.5px] border-[var(--color-gold)]/70 group-hover:border-[var(--color-gold)] transition-all duration-500 ${
          hoverExpand ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5' : ''
        }`}
      />
      {/* Bottom-Right */}
      <span
        style={dim}
        className={`absolute bottom-0 right-0 border-b-[1.5px] border-r-[1.5px] border-[var(--color-gold)]/70 group-hover:border-[var(--color-gold)] transition-all duration-500 ${
          hoverExpand ? 'group-hover:translate-x-0.5 group-hover:translate-y-0.5' : ''
        }`}
      />
      {/* Bottom-Left */}
      <span
        style={dim}
        className={`absolute bottom-0 left-0 border-b-[1.5px] border-l-[1.5px] border-[var(--color-gold)]/70 group-hover:border-[var(--color-gold)] transition-all duration-500 ${
          hoverExpand ? 'group-hover:-translate-x-0.5 group-hover:translate-y-0.5' : ''
        }`}
      />
    </div>
  );
}

/**
 * Vector antique-gold laurel sprig used beside monograms and section titles.
 */
export function LaurelSprig({ side = 'left', className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 28 32"
      fill="none"
      className={`${className} text-[var(--color-gold)] ${side === 'right' ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M21 28C13.5 24 9.5 16.5 11.5 6.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      {/* Leaves */}
      <path d="M12.2 7.5C9.2 6.8 7.5 4.8 8.2 2.5C10.8 3.2 12.2 5 12.2 7.5Z" fill="currentColor" fillOpacity="0.88" />
      <path d="M11 12.5C7.6 11.8 5.5 9.6 6.2 7C9.1 7.8 10.8 9.8 11 12.5Z" fill="currentColor" fillOpacity="0.82" />
      <path d="M11.6 17.8C8 17.5 5.6 15.6 6.1 12.8C9.1 13.4 11 15.2 11.6 17.8Z" fill="currentColor" fillOpacity="0.78" />
      <path d="M13.6 22.8C10 23 7.4 21.6 7.4 18.8C10.5 18.9 12.6 20.4 13.6 22.8Z" fill="currentColor" fillOpacity="0.75" />
      <path d="M17.2 26.5C13.9 27.6 11.1 26.8 10.4 24.3C13.4 23.7 15.8 24.6 17.2 26.5Z" fill="currentColor" fillOpacity="0.7" />
      {/* Inner counter-leaves */}
      <path d="M12.2 10.2C14.8 8.5 17 8.4 18.4 10C16.2 11.6 14.1 11.7 12.2 10.2Z" fill="currentColor" fillOpacity="0.55" />
      <path d="M12.2 15.6C15 14 17.2 14.1 18.6 15.9C16.3 17.3 14.1 17.2 12.2 15.6Z" fill="currentColor" fillOpacity="0.52" />
      <path d="M14.2 21C17 19.6 19.3 20 20.4 22C18 23 15.8 22.7 14.2 21Z" fill="currentColor" fillOpacity="0.48" />
    </svg>
  );
}

/**
 * Horizontal antique-gold divider with centered Roman numeral medallion or laurel emblem.
 */
export function SectionDivider({ numeral, className = '' }) {
  return (
    <div className={`w-full flex items-center justify-center gap-4 py-2 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[var(--color-gold)]/35 to-[var(--color-gold)]/70" />
      {numeral ? (
        <div className="relative flex items-center justify-center w-9 h-9 rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-obsidian)]/90 shadow-[0_0_16px_rgba(212,175,55,0.18)]">
          <span className="font-display text-xs tracking-widest text-[var(--color-gold)]">{numeral}</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <LaurelSprig side="left" className="w-4 h-4 opacity-80" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
          <LaurelSprig side="right" className="w-4 h-4 opacity-80" />
        </div>
      )}
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[var(--color-gold)]/35 to-[var(--color-gold)]/70" />
    </div>
  );
}

/**
 * Laurel-flanked section header matching the attached design system.
 */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'right',
  showLaurels = true,
  className = '',
}) {
  const alignClasses =
    align === 'center'
      ? 'items-center text-center mx-auto'
      : align === 'left'
      ? 'items-start text-left mr-auto'
      : 'items-end text-right ml-auto';

  // Auto-split the final word as an editorial gold accent when accent prop is omitted
  let primaryPart = title;
  let accentPart = accent;
  if (!accentPart && typeof title === 'string') {
    const words = title.trim().split(/\s+/);
    if (words.length >= 2) {
      accentPart = words.pop();
      primaryPart = words.join(' ');
    }
  }

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[var(--color-gold)]/60" />
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[var(--color-gold)]/60" />
        </div>
      )}

      <div className="inline-flex items-center gap-3 sm:gap-4">
        {showLaurels && <LaurelSprig side="left" className="w-5 h-6 sm:w-6 sm:h-7 opacity-90 flex-shrink-0" />}
        <KineticHeading
          primary={primaryPart}
          accent={accentPart}
          inline
          align={align}
          className="heading-xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]"
        />
        {showLaurels && <LaurelSprig side="right" className="w-5 h-6 sm:w-6 sm:h-7 opacity-90 flex-shrink-0" />}
      </div>

      {subtitle && (
        <KineticText parallax={8} className="mt-3 text-xs sm:text-sm font-sans text-[var(--color-stone)] tracking-wide max-w-xl">
          {subtitle}
        </KineticText>
      )}
    </div>
  );
}

/**
 * Royal Burgundy / Obsidian CTA Button with subtle magnetic pull.
 */
export function RoyalButton({
  children,
  variant = 'primary',
  href,
  download,
  target,
  rel,
  onClick,
  showArrow = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const baseClass =
    variant === 'primary'
      ? 'btn-gold-primary'
      : 'btn-gold-secondary';

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={14}
          className="text-[var(--color-gold)] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </>
  );

  const sharedClasses = `group/btn relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-sm text-xs font-sans font-medium tracking-[0.14em] uppercase cursor-pointer select-none ${baseClass} ${className}`;

  if (href) {
    return (
      <Magnetic strength={0.2}>
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          onClick={onClick}
          className={sharedClasses}
          {...rest}
        >
          {content}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={0.2}>
      <button type={type} onClick={onClick} className={sharedClasses} {...rest}>
        {content}
      </button>
    </Magnetic>
  );
}

/**
 * Royal Tag / Chip matching the "Tags / Chips" spec in the design system.
 */
export function RoyalChip({ icon, label, active = false, onClick, className = '' }) {
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans tracking-wide border transition-all duration-300 ${
        active
          ? 'bg-[var(--color-burgundy)]/80 border-[var(--color-gold)] text-[var(--color-parchment)] shadow-[0_0_16px_rgba(212,175,55,0.22)]'
          : 'bg-[var(--color-obsidian)]/80 border-[var(--color-gold)]/28 text-[var(--color-parchment)]/85 hover:border-[var(--color-gold)]/70 hover:bg-[var(--color-burgundy)]/35 hover:text-[var(--color-parchment)]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {icon && <span className="text-[var(--color-gold)] flex-shrink-0">{icon}</span>}
      <span>{label}</span>
    </Tag>
  );
}

/**
 * Circular arrow indicator on cards that fills with antique gold on parent `.group` hover.
 */
export function CircularArrow({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--color-gold)]/45 text-[var(--color-gold)] bg-[var(--color-obsidian)]/70 group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-obsidian)] group-hover:shadow-[0_0_16px_rgba(212,175,55,0.45)] transition-all duration-400 ${className}`}
      aria-hidden="true"
    >
      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </span>
  );
}
