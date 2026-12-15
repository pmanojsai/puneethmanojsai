import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { CornerBrackets, RoyalButton } from './ui/RoyalPrimitives';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const hasLive = project?.live && project.live !== '#';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Project Showcase`}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-end justify-center pt-6 sm:pt-10"
          onClick={onClose}
        >
          {/* Slide-Up Full-Width Cinematic Sheet (Exact Match to Reference Sheet) */}
          <motion.div
            data-lenis-prevent
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full overflow-y-auto rounded-t-2xl bg-[#0A0A0A] border-t border-[var(--color-gold)]/55 shadow-[0_-25px_90px_rgba(0,0,0,0.95)]"
          >
            {/* Top Full-Bleed Visual Hero Banner */}
            <div className="relative w-full h-[52vh] sm:h-[64vh] overflow-hidden">
              <img
                src={project.coverImage}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Moody Dark Vignette & Bottom Blend into Sheet Body */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/35 to-black/30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
              />

              {/* Top Controls Bar inside Sheet */}
              <div className="relative z-20 flex items-center justify-between px-6 sm:px-12 pt-5 sm:pt-7">
                <span className="px-3 py-1 rounded-sm bg-black/65 backdrop-blur-md border border-[var(--color-gold)]/35 text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[var(--color-gold)]">
                  {project.category}
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-black/75 backdrop-blur-md border border-[var(--color-gold)]/40 text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[var(--color-parchment)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer"
                  aria-label="Close Project Showcase"
                >
                  <span>Close</span>
                  <X size={14} />
                </button>
              </div>

              {/* Signature Left Action Trigger (Matches "▪ WATCH" in Reference) */}
              <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 z-20">
                <a
                  href={hasLive ? project.live : project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 cursor-pointer"
                >
                  <span className="w-2.5 h-3.5 rounded-[2px] bg-[var(--color-parchment-light)] group-hover:bg-[var(--color-gold)] transition-colors shadow-[0_0_12px_rgba(246,231,193,0.6)]" />
                  <span className="font-display text-3xl sm:text-5xl text-[#E8B154] group-hover:text-[var(--color-parchment-light)] tracking-wide uppercase transition-colors drop-shadow-[0_6px_20px_rgba(0,0,0,0.85)]">
                    {hasLive ? 'LAUNCH LIVE' : 'VIEW SOURCE'}
                  </span>
                </a>
              </div>

              {/* Bottom Hero Title & Role */}
              <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-12 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="block text-xs sm:text-sm font-sans font-semibold tracking-[0.22em] uppercase text-[var(--color-gold)] mb-2">
                    {project.role}
                  </span>
                  <h3 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[var(--color-parchment-light)] leading-[0.94] uppercase">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base font-sans text-[var(--color-stone)] max-w-md sm:text-right">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Sheet Editorial Details Content */}
            <div className="max-w-6xl mx-auto px-6 sm:px-12 py-10 sm:py-14 space-y-10">
              {/* Overview */}
              <p className="text-base sm:text-xl font-sans text-[var(--color-parchment)]/90 leading-relaxed max-w-4xl">
                {project.desc}
              </p>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="royal-card relative p-6 sm:p-7 rounded-sm">
                  <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                  <span className="eyebrow block mb-2.5">The Challenge</span>
                  <p className="body-md text-[var(--color-stone)]">{project.problem}</p>
                </div>

                <div className="royal-card royal-card-elevated relative p-6 sm:p-7 rounded-sm">
                  <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                  <span className="eyebrow block mb-2.5">Architected Solution</span>
                  <p className="body-md text-[var(--color-parchment)]/90">{project.solution}</p>
                </div>
              </div>

              {/* System Architecture Flow */}
              {project.architectureDiagram?.steps && (
                <div className="royal-card relative p-6 sm:p-8 rounded-sm">
                  <CornerBrackets variant="filigree" size={16} inset={8} hoverExpand={false} />
                  <div className="flex items-center gap-2 mb-5">
                    <Layers size={15} className="text-[var(--color-gold)]" />
                    <span className="eyebrow">System Architecture Flow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {project.architectureDiagram.steps.map((step, idx) => (
                      <div key={step.label} className="flex items-center gap-3">
                        <div className="px-4 py-3 rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-burgundy-deep)]/40">
                          <div className="text-sm font-sans font-semibold text-[var(--color-parchment)]">
                            {step.label}
                          </div>
                          <div className="text-xs font-sans text-[var(--color-gold)]/85">
                            {step.sub}
                          </div>
                        </div>
                        {idx < project.architectureDiagram.steps.length - 1 && (
                          <ArrowRight size={15} className="text-[var(--color-gold)]/70 flex-shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Engineering Highlights + Tech Stack */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
                {project.engineeringHighlights?.length > 0 && (
                  <div className="lg:col-span-2">
                    <span className="eyebrow block mb-4">Engineering Highlights</span>
                    <ul className="space-y-3">
                      {project.engineeringHighlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-base font-sans text-[var(--color-stone)] leading-relaxed"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-[var(--color-gold)] flex-shrink-0 mt-1"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <span className="eyebrow block mb-4">Technologies</span>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-sm bg-[#120D0E] border border-[var(--color-gold)]/28 text-xs font-sans font-medium tracking-wide text-[var(--color-parchment)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <RoyalButton
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      showArrow
                    >
                      Source Code
                    </RoyalButton>

                    {hasLive && (
                      <RoyalButton
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>Launch Live</span>
                          <ExternalLink size={13} className="text-[var(--color-gold)]" />
                        </span>
                      </RoyalButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
