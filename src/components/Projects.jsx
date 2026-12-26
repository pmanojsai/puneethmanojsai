import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Crown } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';
import { KineticHeading, KineticText } from './ui/ScrollTypography';
import { soundEngine } from '../utils/soundEngine';

const SILK_EASE = [0.22, 1, 0.36, 1];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      {/* Solid Obsidian Showcase: hides 3D character cleanly */}
      <section
        id="projects"
        className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-12 bg-[#0B0B0B] z-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(90, 14, 30, 0.22) 0%, transparent 58%), radial-gradient(ellipse at 18% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Flush Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-6 bg-[var(--color-gold)]/70" />
                <span className="eyebrow">03 · Selected Works</span>
              </div>

              <KineticHeading
                primary="Featured"
                accent="Projects"
                inline
                align="left"
                className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[0.94] tracking-[-0.025em]"
              />
            </div>

            <div className="flex items-center gap-4 md:pb-1">
              <KineticText parallax={6}>
                <span className="text-xs sm:text-sm font-sans text-[var(--color-stone)]">
                  Hover a slice to preview · Click to open full architecture.
                </span>
              </KineticText>
              <span className="px-3 py-1 rounded-full border border-[var(--color-gold)]/30 bg-[#140C0E] text-[11px] font-mono font-medium tracking-wider uppercase text-[var(--color-gold)] whitespace-nowrap tabular-nums">
                0{activeIdx + 1} / 0{projectsData.length}
              </span>
            </div>
          </div>

          {/* DESKTOP: Horizontal Expanding Slit Accordion Gallery (Matches Reference) */}
          <div className="hidden md:flex w-full h-[540px] lg:h-[580px] rounded-md overflow-hidden border border-[var(--color-gold)]/25 bg-[#0E0B0C] shadow-[0_28px_70px_rgba(0,0,0,0.85)] divide-x divide-[var(--color-gold)]/22">
            {projectsData.map((project, idx) => {
              const isActive = activeIdx === idx;
              const isTopAligned =
                project.id === 'ojas-raksha' ||
                project.id === 'klef-ieee' ||
                project.id === 'aicsdf-2026';

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => {
                    if (activeIdx !== idx) {
                      soundEngine.playAccordionSlide();
                      setActiveIdx(idx);
                    }
                  }}
                  onClick={() => {
                    if (isActive) {
                      soundEngine.playModalOpen();
                      setSelectedProject(project);
                    } else {
                      soundEngine.playAccordionSlide();
                      setActiveIdx(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isActive) setSelectedProject(project);
                      else setActiveIdx(idx);
                    }
                  }}
                  aria-label={
                    isActive
                      ? `Open ${project.title} case study`
                      : `Preview ${project.title}`
                  }
                  data-cursor={isActive ? 'Open ↗' : 'Preview'}
                  className={`relative h-full overflow-hidden cursor-pointer select-none transition-[flex-grow,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                      ? 'flex-[5.4] bg-gradient-to-b from-[#170D10] via-[#100C0D] to-[#0A090A]'
                      : 'flex-[0.85] hover:flex-[1.1] bg-[#0B090A]'
                    }`}
                >
                  {/* Collapsed Slit View */}
                  {!isActive && (
                    <div className="relative w-full h-full flex flex-col justify-between items-center py-6 px-2 group/slit">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                        className={`absolute inset-0 w-full h-full object-cover opacity-55 group-hover/slit:opacity-80 group-hover/slit:scale-105 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isTopAligned ? 'object-top' : 'object-center'
                          }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/58 to-black/88"
                      />

                      <span className="relative z-10 font-display text-xl lg:text-2xl text-[var(--color-gold)]/80 group-hover/slit:text-[var(--color-gold)] transition-colors">
                        0{idx + 1}
                      </span>

                      <div className="relative z-10 flex-1 flex items-center justify-center overflow-hidden">
                        <span
                          className="font-display text-lg lg:text-xl tracking-[0.14em] uppercase text-[var(--color-parchment)]/85 group-hover/slit:text-[var(--color-parchment-light)] whitespace-nowrap transition-colors"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {project.title}
                        </span>
                      </div>

                      <span className="relative z-10 w-2 h-2 rotate-45 border border-[var(--color-gold)]/55 group-hover/slit:bg-[var(--color-gold)] transition-colors" />
                    </div>
                  )}

                  {/* Expanded Showcase Mat View */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: SILK_EASE }}
                        className="relative w-full h-full p-6 lg:p-10 flex flex-col justify-between"
                      >
                        {/* Top Metadata Row */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="font-display text-2xl text-[var(--color-gold)]">
                              0{idx + 1}
                            </span>
                            <span className="h-[1px] w-5 bg-[var(--color-gold)]/45" />
                            <span className="text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[var(--color-stone)]">
                              {project.role}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {project.featured && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-gold)] text-[var(--color-obsidian)] text-[10px] font-sans font-bold tracking-[0.14em] uppercase">
                                <Crown size={11} />
                                <span>Patent Filed</span>
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full border border-[var(--color-gold)]/30 bg-black/50 text-[10px] font-sans font-semibold tracking-[0.16em] uppercase text-[var(--color-gold)]">
                              {project.category}
                            </span>
                          </div>
                        </div>

                        {/* Center Framed Artwork inside Royal Mat (Exact nod to Botanica frame) */}
                        <div className="relative my-auto py-3 flex items-center justify-center">
                          <div className="relative w-full max-w-[540px] aspect-[16/9] rounded-sm overflow-hidden border border-[var(--color-gold)]/35 shadow-[0_24px_55px_rgba(0,0,0,0.85)] bg-[#080708] group/frame">
                            <img
                              src={project.coverImage}
                              alt={project.title}
                              className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/frame:scale-[1.03] ${isTopAligned ? 'object-top' : 'object-center'
                                }`}
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                            />
                            {/* Floating Label Tag on Framed Artwork */}
                            <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#0A0909]/92 border border-[var(--color-gold)]/45 text-[11px] font-sans font-semibold tracking-wider text-[var(--color-parchment-light)] shadow-lg">
                              {project.title}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Title, Description & Open CTA */}
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-3 border-t border-white/[0.08]">
                          <div className="max-w-xl">
                            <h3 className="font-display text-2xl lg:text-3xl text-[var(--color-parchment)] leading-none uppercase mb-1">
                              {project.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-sans text-[var(--color-stone)] line-clamp-2">
                              {project.desc}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 flex-shrink-0">
                            <div className="hidden xl:flex items-center gap-1.5">
                              {project.tech.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="px-2 py-0.5 rounded-sm bg-black/60 border border-white/10 text-[10px] font-sans text-[var(--color-parchment)]/80"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(project);
                              }}
                              className="btn-gold-primary px-4 py-2 rounded-full text-[11px] font-sans font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>Open Project</span>
                              <ArrowUpRight size={13} className="text-[var(--color-gold)]" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* MOBILE / TABLET (< md): Smooth Vertical Tap-to-Open Cards */}
          <div className="grid grid-cols-1 gap-6 md:hidden">
            {projectsData.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, delay: idx * 0.05, ease: SILK_EASE }}
                onClick={() => setSelectedProject(project)}
                className="rounded-md overflow-hidden border border-[var(--color-gold)]/22 bg-[#100D0E]/90 cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${project.id === 'ojas-raksha' ||
                        project.id === 'klef-ieee' ||
                        project.id === 'aicsdf-2026'
                        ? 'object-top'
                        : 'object-center'
                      }`}
                  />
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 bg-[#0A0909]/90 border border-[var(--color-gold)]/40 text-[10px] font-sans font-semibold text-[var(--color-parchment)]">
                    {project.category}
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[var(--color-gold)]">
                    0{idx + 1} · {project.role}
                  </span>
                  <h3 className="font-display text-2xl text-[var(--color-parchment)] uppercase mt-1 mb-1.5">
                    {project.title}
                  </h3>
                  <p className="body-sm text-[var(--color-stone)] line-clamp-2 mb-4">
                    {project.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                    <span>Open Project</span>
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
