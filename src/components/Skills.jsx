import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KineticHeading, KineticText } from './ui/ScrollTypography';
import TechLogo from './ui/TechLogos';

const SILK_EASE = [0.22, 1, 0.36, 1];

const BLUEPRINT_LAYERS = [
  {
    id: 'Frontend',
    index: '01',
    title: 'Frontend & Mobile',
    direction: 'left',
    items: [
      { id: 'react', name: 'React.js', detail: 'Ojas Raksha · Udhi Tech · IEEE' },
      { id: 'nextjs', name: 'Next.js', detail: 'SSR · Production Web Apps' },
      { id: 'reactnative', name: 'React Native', detail: 'MedPilot Cross-Platform Mobile' },
      { id: 'typescript', name: 'TypeScript', detail: 'Type-safe UI & API Contracts' },
      { id: 'tailwind', name: 'Tailwind CSS', detail: 'Design Tokens & Responsive UI' },
      { id: 'framer', name: 'Motion & GSAP', detail: 'Choreographed Scroll & 3D' },
    ],
  },
  {
    id: 'Backend',
    index: '02',
    title: 'APIs, Data & Core',
    direction: 'right',
    items: [
      { id: 'nodejs', name: 'Node.js', detail: 'Event-Driven Microservices' },
      { id: 'express', name: 'Express.js', detail: 'RBAC & Consent Gateways' },
      { id: 'springboot', name: 'Spring Boot', detail: 'Java Backend & REST APIs' },
      { id: 'python', name: 'Python', detail: 'AI Pipelines & Flask' },
      { id: 'fastapi', name: 'FastAPI', detail: 'Verdict Claim Verification API' },
      { id: 'java', name: 'Java', detail: 'DSA · CodeChef 2-Star · LC 100+' },
      { id: 'mongodb', name: 'MongoDB', detail: 'Certified Associate Developer' },
      { id: 'postgresql', name: 'PostgreSQL', detail: 'Relational SQL Databases' },
    ],
  },
  {
    id: 'Cloud & Sec',
    index: '03',
    title: 'Cloud, DevOps & Security',
    direction: 'left',
    items: [
      { id: 'aws', name: 'AWS Cloud', detail: 'Solutions Architect – Associate · KMS' },
      { id: 'docker', name: 'Docker', detail: 'Containerized Deployments' },
      { id: 'cicd', name: 'GitHub CI/CD', detail: 'Automated Build & Release' },
      { id: 'vercel', name: 'Vercel Edge', detail: 'Production Hosting & Preview' },
      { id: 'security', name: 'DPDP / OWASP', detail: 'AES-256 · Applied Cryptography' },
    ],
  },
  {
    id: 'Web3 & AI',
    index: '04',
    title: 'Web3 & Applied AI',
    direction: 'right',
    items: [
      { id: 'solidity', name: 'Solidity', detail: 'Auditable Consent Contracts' },
      { id: 'algorand', name: 'Algorand SDK', detail: 'Tech Lead · 10-Member Team' },
      { id: 'ipfs', name: 'IPFS', detail: 'Encrypted Decentralized Storage' },
      { id: 'ethers', name: 'Ethers.js', detail: 'Wallet-Signature Auth & Web3.js' },
      { id: 'ai', name: 'Applied AI', detail: 'Verdict · OpenAI API · NLP · MedPilot' },
    ],
  },
];

const TABS = ['All', 'Frontend', 'Backend', 'Cloud & Sec', 'Web3 & AI'];

function TechPill({ tech, hoveredTech, onHover }) {
  const isFocused = hoveredTech?.id === tech.id;
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      onMouseEnter={() => onHover(tech)}
      onMouseLeave={() => onHover(null)}
      className={`group/tech inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-colors duration-300 cursor-default select-none flex-shrink-0 ${
        isFocused
          ? 'bg-[var(--color-burgundy)]/65 border-[var(--color-gold)]/70 shadow-[0_0_20px_rgba(212,175,55,0.2)]'
          : 'bg-[#110D0E]/75 border-white/10 hover:border-[var(--color-gold)]/55'
      }`}
    >
      <TechLogo id={tech.id} className="w-[18px] h-[18px]" />

      <span
        className={`font-sans text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 ${
          isFocused
            ? 'text-[var(--color-parchment-light)]'
            : 'text-[var(--color-parchment)]/85 group-hover/tech:text-[var(--color-parchment-light)]'
        }`}
      >
        {tech.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredTech, setHoveredTech] = useState(null);

  const visibleLayers =
    activeTab === 'All'
      ? BLUEPRINT_LAYERS
      : BLUEPRINT_LAYERS.filter((layer) => layer.id === activeTab);

  const isFiltered = activeTab !== 'All';

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-end lg:justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-44 sm:pt-48 pb-20 lg:py-24 overflow-hidden"
    >
      {/* Desktop: Transparent left gradient so 3D character is NEVER cut or occluded */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 40%, rgba(10,10,10,0.48) 55%, rgba(10,10,10,0.86) 100%)',
        }}
      />

      {/* Mobile: Keep upper character turnaround visible behind blueprints */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.05) 0%, rgba(10,10,10,0.45) 34%, rgba(10,10,10,0.78) 100%)',
        }}
      />

      {/* Right ~56-60% Column leaving ~40-50% padding/canvas clear on the left */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.85, ease: SILK_EASE }}
        className="w-full lg:w-[58%] lg:max-w-[740px] ml-auto relative z-10"
      >
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="h-[1px] w-6 bg-[var(--color-gold)]/70" />
            <span className="eyebrow">02 · Engineering Blueprints</span>
          </div>

          <KineticHeading
            primary="Engineering"
            accent="Blueprints"
            inline
            align="left"
            className="font-display text-3xl sm:text-4xl xl:text-[3.1rem] leading-[0.95] tracking-[-0.025em] mb-2.5"
          />

          <KineticText parallax={8}>
            <p className="body-sm sm:body-md text-[var(--color-stone)] max-w-xl">
              Four layered architecture stacks powering production interfaces, APIs, cloud security, Web3 &amp; AI.
            </p>
          </KineticText>
        </div>

        {/* Single-Row Segmented Filter Capsule */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="overflow-x-auto max-w-full">
            <div
              role="tablist"
              aria-label="Filter engineering stack by layer"
              className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-full border border-white/12 bg-[#120D0E]/90 backdrop-blur-md whitespace-nowrap"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold tracking-wide transition-colors duration-300 cursor-pointer ${
                      active
                        ? 'text-[var(--color-parchment-light)]'
                        : 'text-[var(--color-stone)] hover:text-[var(--color-parchment)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#681123] to-[#420915] border border-[var(--color-gold)]/55 shadow-[0_0_16px_rgba(212,175,55,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <span className="text-xs font-sans text-[var(--color-stone)] min-h-[1.25rem]">
            {hoveredTech ? (
              <>
                <span className="text-[var(--color-gold)] font-semibold">{hoveredTech.name}</span>
                <span className="mx-1.5 text-white/25">·</span>
                <span className="text-[var(--color-parchment)]/90">{hoveredTech.detail}</span>
              </>
            ) : (
              <span className="text-[11px] uppercase tracking-wider text-[var(--color-gold)]/80">
                Hover to pause &amp; inspect
              </span>
            )}
          </span>
        </div>

        {/* Smoothly Animated Blueprint Layers */}
        <div className="divide-y divide-white/[0.08]">
          <AnimatePresence mode="popLayout">
            {visibleLayers.map((layer, layerIdx) => (
              <motion.div
                layout
                key={layer.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.55, delay: layerIdx * 0.06, ease: SILK_EASE }}
                className="py-5 sm:py-6"
              >
                <div className="flex items-center justify-between gap-4 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-sans font-semibold tracking-[0.18em] text-[var(--color-gold)]">
                      {layer.index}
                    </span>
                    <h3 className="font-sans text-base sm:text-lg font-semibold text-[var(--color-parchment)]">
                      {layer.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-sans uppercase tracking-widest text-[var(--color-stone)]/80">
                    {layer.items.length} Tools
                  </span>
                </div>

                {isFiltered ? (
                  /* Static Clean Wrap Grid when a specific layer tab is selected */
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {layer.items.map((tech) => (
                      <TechPill
                        key={tech.id}
                        tech={tech}
                        hoveredTech={hoveredTech}
                        onHover={setHoveredTech}
                      />
                    ))}
                  </div>
                ) : (
                  /* Silky Smooth Alternating Infinite Marquee Track in 'All' view (pauses on hover) */
                  <div
                    className="marquee-track relative w-full overflow-hidden py-1"
                    style={{
                      maskImage:
                        'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                    }}
                  >
                    <div
                      className={`flex items-center gap-3 w-max ${
                        layer.direction === 'left'
                          ? 'animate-marquee-left'
                          : 'animate-marquee-right'
                      }`}
                    >
                      {[...layer.items, ...layer.items].map((tech, dupIdx) => (
                        <TechPill
                          key={`${tech.id}-${dupIdx}`}
                          tech={tech}
                          hoveredTech={hoveredTech}
                          onHover={setHoveredTech}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
