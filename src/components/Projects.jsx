import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Crown } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      {/* Solid Obsidian Exhibition Vault: completely hides 3D character behind */}
      <section
        id="projects"
        className="relative w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-[#0B0B0B] z-20 overflow-hidden"
      >
        {/* Subtle Warm Obsidian-Burgundy Top Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 85% 10%, rgba(90, 14, 30, 0.22) 0%, transparent 50%), radial-gradient(ellipse at 15% 65%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Wow-Tapes-Inspired Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="flex items-center gap-10 sm:gap-20">
              <span className="text-xs sm:text-sm font-sans font-medium tracking-[0.14em] text-[var(--color-stone)]">
                Selected projects
              </span>
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-parchment)]">
                {projectsData.length}
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] text-[var(--color-parchment)] leading-[0.9] text-left md:text-right tracking-[0.015em] uppercase">
              ONE BUILD AT A
              <br />
              <span className="text-[#E8B154]">TIME</span>
            </h2>
          </div>

          {/* Vertical Stack of Wide Cinematic Project Banners */}
          <div className="flex flex-col gap-5 sm:gap-6">
            {projectsData.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                aria-label={`Open ${project.title} project details`}
                className="group relative w-full h-[250px] sm:h-[340px] lg:h-[390px] rounded-md overflow-hidden border border-[var(--color-gold)]/18 hover:border-[var(--color-gold)]/60 bg-[#0A0A0A] cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-colors duration-500"
              >
                {/* Full-Bleed Editorial Cover Image */}
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-[1.035] transition-transform duration-700 ease-out"
                />

                {/* Cinematic Bottom & Top Gradient Scrims */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20 group-hover:from-black/80 transition-colors duration-500"
                />

                {/* Top Right Subtle Action / Patent Pill */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 flex items-center gap-2">
                  {project.featured && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-gold)] text-[var(--color-obsidian)] text-[10px] font-sans font-bold tracking-[0.14em] uppercase shadow-[0_0_16px_rgba(212,175,55,0.4)]">
                      <Crown size={11} />
                      <span>Patent Filed</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 group-hover:border-[var(--color-gold)]/60 text-[10px] font-sans font-semibold tracking-[0.16em] uppercase text-[var(--color-parchment)] opacity-80 group-hover:opacity-100 transition-all">
                    <span>Open</span>
                    <ArrowUpRight size={12} className="text-[var(--color-gold)]" />
                  </span>
                </div>

                {/* Bottom Clean Title (left) & Category • Role (right) */}
                <div className="absolute bottom-0 inset-x-0 z-10 px-5 py-4 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5">
                  <div>
                    <h3 className="font-sans text-lg sm:text-2xl font-semibold tracking-wide text-[var(--color-parchment-light)] group-hover:text-[var(--color-gold-hover)] transition-colors normal-case">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans text-[var(--color-stone)]/90 line-clamp-1 max-w-xl">
                      {project.subtitle}
                    </p>
                  </div>

                  <span className="text-xs sm:text-sm font-sans font-medium tracking-wider text-[var(--color-parchment)]/85 sm:text-right flex-shrink-0">
                    {project.category} <span className="text-[var(--color-gold)] mx-1">•</span> {project.role}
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
