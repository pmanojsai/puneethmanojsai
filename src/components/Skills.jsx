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

const TOTAL_TOOLS = BLUEPRINT_LAYERS.reduce((sum, l) => sum + l.items.length, 0);
const TABS = ['All', 'Frontend', 'Backend', 'Cloud & Sec', 'Web3 & AI'];

function TechToken({ tech, hoveredTech, onHover }) {
  const isFocused = hoveredTech?.id === tech.id;
  return (
    <motion.div
      whileHover={{ y: -1.5 }}
      transition={{ duration: 0.25, ease: SILK_EASE }}
      onMouseEnter={() => onHover(tech)}
      onMouseLeave={() => onHover(null)}
      className={`group/tech relative inline-flex items-center gap-2.5 px-3.5 py-2 border-b transition-colors duration-300 cursor-default select-none flex-shrink-0 ${
        isFocused
          ? 'border-[var(--color-gold)] bg-[#230B11]/70'
          : 'border-white/[0.1] bg-white/[0.025] hover:border-[var(--color-gold)]/70 hover:bg-[#190C10]/60'
      }`}
    >
      <TechLogo id={tech.id} className="w-[17px] h-[17px]" />
      <span
        className={`font-sans text-xs sm:text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap transition-colors duration-300 ${
          isFocused
            ? 'text-[var(--color-parchment-light)]'
            : 'text-[var(--color-parchment)]/82 group-hover/tech:text-[var(--color-parchment-light)]'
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
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-44 sm:pt-48 pb-16 lg:py-24 overflow-hidden"
    >
      {/* Clean gradient keeping 3D portrait unobstructed on the left */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 40%, rgba(10,10,10,0.48) 56%, rgba(10,10,10,0.9) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.08) 0%, rgba(10,10,10,0.78) 30%, rgba(10,10,10,0.94) 55%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.78, ease: SILK_EASE }}
        className="w-full lg:w-[56%] lg:max-w-[740px] xl:max-w-[780px] ml-auto relative z-10"
      >
        {/* Crisp Editorial Header */}
        <div className="mb-5">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[var(--color-gold)]/75" />
              <span className="eyebrow">03 · Technical Stack</span>
            </div>
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-gold)] tabular-nums">
              {TOTAL_TOOLS} Technologies &middot; 04 Layers
            </span>
          </div>

          <KineticHeading
            primary="Engineering"
            accent="Blueprints"
            inline
            align="left"
            className="font-display font-semibold text-3xl sm:text-[2.6rem] xl:text-[3rem] leading-[1.02] tracking-[-0.03em] mb-2"
          />

          <KineticText parallax={5}>
            <p className="font-editorial italic text-base sm:text-lg text-[var(--color-parchment)]/78 leading-snug">
              Layered production stacks across web, mobile, backend APIs, cloud security, Web3 &amp; applied AI.
            </p>
          </KineticText>
        </div>

        {/* Clean Underline Tab Bar + Live Inspection Readout */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--color-gold)]/28">
          <div
            role="tablist"
            aria-label="Filter engineering stack by layer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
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
                  className={`relative pb-3 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 cursor-pointer ${
                    active
                      ? 'text-[var(--color-gold)]'
                      : 'text-[var(--color-stone)]/75 hover:text-[var(--color-parchment)]'
                  }`}
                >
                  <span>{tab}</span>
                  {active && (
                    <motion.span
                      layoutId="skills-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[var(--color-gold)] shadow-[0_0_10px_rgba(212,175,55,0.55)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pb-3 font-mono text-[10px] tracking-[0.14em] uppercase min-h-[1rem] text-[var(--color-stone)]/80 truncate">
            {hoveredTech ? (
              <span>
                <strong className="text-[var(--color-gold)]">{hoveredTech.name}</strong>
                <span className="mx-2 text-[var(--color-gold)]/45">/</span>
                <span className="text-[var(--color-parchment)]/90">{hoveredTech.detail}</span>
              </span>
            ) : (
              <>
                <span className="hidden md:inline">Hover any tool to inspect</span>
                <span className="md:hidden">Filter by stack layer above</span>
              </>
            )}
          </div>
        </div>

        {/* Compact Architectural Layer Rows — All 4 Fit Cleanly in 800px Viewport */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          <AnimatePresence mode="popLayout">
            {visibleLayers.map((layer, layerIdx) => (
              <motion.div
                layout
                key={layer.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.42, delay: layerIdx * 0.04, ease: SILK_EASE }}
                className="py-3.5 sm:py-4"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-gold)] tabular-nums">
                      /{layer.index}
                    </span>
                    <h3 className="font-display font-semibold text-base sm:text-[1.1rem] tracking-[-0.015em] text-[var(--color-parchment)]">
                      {layer.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-stone)]/65 tabular-nums">
                    0{layer.items.length} Tools
                  </span>
                </div>

                {isFiltered ? (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {layer.items.map((tech) => (
                      <TechToken
                        key={tech.id}
                        tech={tech}
                        hoveredTech={hoveredTech}
                        onHover={setHoveredTech}
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    className="marquee-track relative w-full overflow-hidden py-0.5 pr-4"
                    style={{
                      maskImage:
                        'linear-gradient(to right, transparent 0%, black 7%, black 92%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, black 7%, black 92%, transparent 100%)',
                    }}
                  >
                    <div
                      className={`flex items-center gap-2.5 w-max ${
                        layer.direction === 'left'
                          ? 'animate-marquee-left'
                          : 'animate-marquee-right'
                      }`}
                    >
                      {layer.items.map((tech) => (
                        <TechToken
                          key={tech.id}
                          tech={tech}
                          hoveredTech={hoveredTech}
                          onHover={setHoveredTech}
                        />
                      ))}
                      <div aria-hidden="true" className="flex items-center gap-2.5">
                        {layer.items.map((tech) => (
                          <TechToken
                            key={`${tech.id}-dup`}
                            tech={tech}
                            hoveredTech={hoveredTech}
                            onHover={setHoveredTech}
                          />
                        ))}
                      </div>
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
