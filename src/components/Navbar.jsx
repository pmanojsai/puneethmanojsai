import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  FileBadge,
  Command,
  Search,
  Copy,
  Check,
  Download,
  CornerDownLeft,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LaurelSprig, CornerBrackets } from './ui/RoyalPrimitives';
import { soundEngine } from '../utils/soundEngine';

const NAV_ITEMS = [
  { name: 'Home', num: '01', href: '#home', id: 'home', desc: 'Overview & 3D showcase' },
  { name: 'About', num: '02', href: '#about', id: 'about', desc: 'Bio, metrics & core pillars' },
  { name: 'Skills', num: '03', href: '#skills', id: 'skills', desc: '4-layer Engineering Blueprints' },
  { name: 'Projects', num: '04', href: '#projects', id: 'projects', desc: 'Ojas Raksha, Verdict AI & portals' },
  { name: 'Awards', num: '05', href: '#awards', id: 'awards', desc: 'Patent, published paper & IEEE honours' },
  { name: 'Experience', num: '06', href: '#experience', id: 'experience', desc: 'MedPilot, Udhi Tech & leadership' },
  { name: 'Certifications', num: '07', href: '#certifications', id: 'certifications', desc: 'AWS, MongoDB & Salesforce' },
  { name: 'Contact', num: '08', href: '#contact', id: 'contact', desc: 'Direct channels & resume' },
];

const PRIMARY_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
];

const EMAIL = '2320090028csit@gmail.com';

export default function Navbar({ onOpenRecruiter, revealed = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());

  useEffect(() => {
    return soundEngine.subscribe(setSoundOn);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy for live chapter tracking
  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Cmd+K / Ctrl+K shortcut for Command Index
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeChapter = NAV_ITEMS.find((n) => n.id === activeId) || NAV_ITEMS[0];

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_ITEMS;
    return NAV_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
    );
  }, [query]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      soundEngine.playSuccess();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      {/* Subtle Top Scrim on scroll (leaves center portrait head completely open when at top) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 inset-x-0 h-20 z-[43] transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.45) 55%, rgba(10,10,10,0) 100%)',
        }}
      />

      {/* Split Corner Navigation: Left Brand+Chapter Pill + Right Command Dock (Never crosses portrait head) */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={revealed ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className="fixed top-4 left-0 right-0 z-[45] px-4 sm:px-8 lg:px-12 flex items-center justify-between pointer-events-none"
      >
        {/* LEFT ANCHOR: Crest + Live Section + Availability Status */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <a
            href="#home"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-gold)]/35 bg-[#0C0A0A]/85 backdrop-blur-md hover:border-[var(--color-gold)] hover:shadow-[0_0_20px_rgba(212,175,55,0.28)] transition-all duration-400 group"
            aria-label="Puneeth Manoj Sai Home"
          >
            <LaurelSprig side="left" className="w-3.5 h-4 opacity-90" />
            <span className="font-display text-sm sm:text-base tracking-[0.18em] text-[var(--color-parchment)] group-hover:text-[var(--color-gold)] transition-colors">
              PMS
            </span>
            <LaurelSprig side="right" className="w-3.5 h-4 opacity-90" />
          </a>

          {/* Live Section & Open-to-Work Pill (opens Command Index on click) */}
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#0C0A0A]/80 backdrop-blur-md hover:border-[var(--color-gold)]/45 transition-all duration-300 cursor-pointer group"
            title="Open Quick Jump & Actions (Ctrl/Cmd + K)"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-[11px] font-sans font-medium tracking-wide text-[var(--color-parchment)]/90">
              <span className="text-[var(--color-gold)] font-semibold">{activeChapter.num}</span>
              <span className="mx-1.5 text-white/25">/</span>
              <span className="uppercase tracking-wider">{activeChapter.name}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-xs bg-white/[0.06] border border-white/10 text-[9px] font-sans font-semibold text-[var(--color-stone)] group-hover:text-[var(--color-gold)]">
              <Command size={9} />K
            </span>
          </button>
        </div>

        {/* RIGHT ANCHOR: Focused High-Signal Dock (Stays strictly on right side) */}
        <nav className="pointer-events-auto flex items-center gap-2">
          {/* Core 4 Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-full border border-[var(--color-gold)]/22 bg-[#0C0A0A]/85 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
            {PRIMARY_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3 py-1 rounded-full text-[11px] font-sans font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${isActive
                      ? 'text-[var(--color-parchment-light)] font-semibold'
                      : 'text-[var(--color-stone)] hover:text-[var(--color-parchment)]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-dock-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-burgundy)]/75 border border-[var(--color-gold)]/45"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="px-2.5 py-1 rounded-full text-[11px] font-sans font-medium tracking-[0.12em] uppercase text-[var(--color-gold)]/90 hover:text-[var(--color-gold-hover)] hover:bg-white/[0.04] transition-colors cursor-pointer"
              aria-label="Open full section index"
            >
              All ▾
            </button>
          </div>

          {/* Sound EQ Toggle Pill */}
          <button
            type="button"
            onClick={() => soundEngine.toggle()}
            aria-label={soundOn ? 'Mute site audio' : 'Unmute site audio'}
            title={soundOn ? 'Sound On — Click to Mute' : 'Sound Muted — Click to Enable'}
            className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
              soundOn
                ? 'border-[var(--color-gold)]/40 bg-[#0C0A0A]/85 text-[var(--color-parchment)] hover:border-[var(--color-gold)]'
                : 'border-white/12 bg-[#0C0A0A]/80 text-[var(--color-stone)] hover:border-[var(--color-gold)]/40'
            }`}
          >
            {soundOn ? (
              <>
                <Volume2 size={12} className="text-[var(--color-gold)]" />
                <span className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                  <span className="w-[1.5px] h-1.5 bg-[var(--color-gold)] animate-pulse" />
                  <span className="w-[1.5px] h-2.5 bg-[var(--color-gold)] animate-pulse [animation-delay:150ms]" />
                  <span className="w-[1.5px] h-1 bg-[var(--color-gold)] animate-pulse [animation-delay:300ms]" />
                </span>
              </>
            ) : (
              <VolumeX size={12} className="text-[var(--color-stone)]" />
            )}
          </button>

          {/* Executive Brief Trigger */}
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="hidden sm:inline-flex btn-gold-secondary px-3.5 py-1.5 rounded-full text-[10px] font-sans font-semibold tracking-[0.14em] uppercase items-center gap-1.5 cursor-pointer backdrop-blur-md"
            title="10-second Executive Candidate Brief"
          >
            <FileBadge size={12} className="text-[var(--color-gold)]" />
            <span>Brief</span>
          </button>

          {/* Primary CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex btn-gold-primary px-4 py-1.5 rounded-full text-[11px] font-sans font-semibold tracking-[0.12em] items-center gap-1.5 cursor-pointer"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={13} className="text-[var(--color-gold)]" />
          </a>

          {/* Mobile Menu Toggle (>= 44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-[var(--color-gold)]/35 bg-[#0C0A0A]/90 backdrop-blur-md hover:border-[var(--color-gold)] text-[var(--color-parchment)] hover:text-[var(--color-gold)] transition-all duration-300 cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Drawer + Backdrop Scrim (prevents underlying Hero text bleed) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-[43] bg-black/78 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[72px] left-1/2 -translate-x-1/2 z-[44] w-[92%] max-h-[calc(100vh-92px)] overflow-y-auto royal-scroll rounded-md border border-[var(--color-gold)]/35 bg-[#0A0809]/98 backdrop-blur-2xl shadow-[0_28px_80px_rgba(0,0,0,0.96)] p-5 flex flex-col gap-1.5 lg:hidden"
            >
              <CornerBrackets variant="architectural" size={14} inset={8} hoverExpand={false} />

              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between text-xs font-sans tracking-[0.16em] py-3 border-b border-white/[0.08] uppercase ${activeId === item.id
                      ? 'text-[var(--color-gold)] font-semibold'
                      : 'text-[var(--color-parchment)]/88 hover:text-[var(--color-gold)]'
                    }`}
                >
                  <span>
                    <span className="text-[var(--color-gold)]/75 mr-2 tabular-nums">{item.num}</span>
                    {item.name}
                  </span>
                  <span className="text-[10px] text-[var(--color-stone)] normal-case tracking-normal">
                    {item.desc}
                  </span>
                </a>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRecruiter?.();
                  }}
                  className="btn-gold-secondary py-3 rounded-full text-[11px] font-sans tracking-wider uppercase cursor-pointer"
                >
                  Executive Brief
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold-primary py-3 rounded-full text-center text-[11px] font-sans tracking-wider uppercase"
                >
                  Let&apos;s Connect ↗
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* High-Value Command Palette / Quick-Jump Modal (Ctrl/Cmd + K or "All ▾") */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Quick Navigation"
            className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4"
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-md border border-[var(--color-gold)]/35 bg-[#0E0B0C]/95 shadow-[0_30px_80px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search size={16} className="text-[var(--color-gold)] flex-shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to section or action..."
                  className="w-full bg-transparent text-sm font-sans text-[var(--color-parchment)] placeholder:text-[var(--color-stone)]/60 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="px-2 py-0.5 rounded-xs border border-white/15 text-[10px] font-sans text-[var(--color-stone)] hover:text-[var(--color-parchment)] cursor-pointer"
                >
                  ESC
                </button>
              </div>

              {/* Section Jumps */}
              <div className="max-h-72 overflow-y-auto royal-scroll p-2 space-y-0.5">
                <span className="block px-3 py-1.5 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[var(--color-gold)]/80">
                  Portfolio Sections
                </span>
                {filteredSections.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setPaletteOpen(false);
                        setQuery('');
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-sm transition-colors ${isActive
                          ? 'bg-[var(--color-burgundy)]/55 text-[var(--color-parchment-light)]'
                          : 'hover:bg-white/[0.05] text-[var(--color-parchment)]/90'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-sans font-semibold text-[var(--color-gold)]">
                          {item.num}
                        </span>
                        <div>
                          <span className="block text-sm font-sans font-medium">
                            {item.name}
                          </span>
                          <span className="block text-[11px] font-sans text-[var(--color-stone)]">
                            {item.desc}
                          </span>
                        </div>
                      </div>
                      <CornerDownLeft size={13} className="text-[var(--color-gold)]/70" />
                    </a>
                  );
                })}
              </div>

              {/* Instant Recruiter Quick Actions */}
              <div className="px-4 py-3 border-t border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/12 bg-white/[0.03] hover:border-[var(--color-gold)]/50 text-xs font-sans text-[var(--color-parchment)] cursor-pointer transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-emerald-400" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} className="text-[var(--color-gold)]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Puneeth_Manoj_Sai_Resume.pdf"
                    onClick={() => setPaletteOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/12 bg-white/[0.03] hover:border-[var(--color-gold)]/50 text-xs font-sans text-[var(--color-parchment)] transition-colors"
                  >
                    <Download size={12} className="text-[var(--color-gold)]" />
                    <span>Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setPaletteOpen(false);
                      onOpenRecruiter?.();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[var(--color-gold)]/35 bg-[var(--color-burgundy)]/45 hover:bg-[var(--color-burgundy)]/70 text-xs font-sans text-[var(--color-parchment)] cursor-pointer transition-colors"
                  >
                    <FileBadge size={12} className="text-[var(--color-gold)]" />
                    <span>10s Executive Brief</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
