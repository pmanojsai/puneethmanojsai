import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileBadge, ChevronRight } from 'lucide-react';
import { LaurelSprig, CornerBrackets } from './ui/RoyalPrimitives';

const NAV_ITEMS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Awards', href: '#awards', id: 'awards' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenRecruiter }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary Navigation"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-[45] w-[93%] max-w-7xl transition-all duration-500 rounded-sm px-4 sm:px-6 py-2.5 flex justify-between items-center ${
          scrolled
            ? 'glassmorphism shadow-[0_14px_40px_rgba(0,0,0,0.75)] border-[var(--color-gold)]/30'
            : 'bg-[var(--color-obsidian)]/45 backdrop-blur-md border border-[var(--color-gold)]/15'
        }`}
      >
        {/* Crest Monogram Logo (PMS flanked by gold laurels) */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus-visible:outline-none"
          aria-label="Puneeth Manoj Sai Home"
        >
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[var(--color-gold)]/35 bg-gradient-to-b from-[var(--color-burgundy-deep)]/60 to-[var(--color-obsidian)] group-hover:border-[var(--color-gold)] group-hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] transition-all duration-400">
            <LaurelSprig side="left" className="w-3.5 h-4 opacity-90" />
            <span className="font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-[var(--color-parchment)] group-hover:text-[var(--color-gold)] transition-colors">
              PMS
            </span>
            <LaurelSprig side="right" className="w-3.5 h-4 opacity-90" />
          </div>
          <span className="hidden xl:inline-block text-[10px] font-sans tracking-[0.22em] text-[var(--color-stone)] uppercase">
            Puneeth Manoj Sai
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[11px] font-sans tracking-[0.12em] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'text-[var(--color-gold)] font-medium text-glow-gold'
                    : 'text-[var(--color-parchment)]/75 hover:text-[var(--color-parchment)]'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="btn-gold-secondary px-3 py-1.5 rounded-sm text-[10px] font-sans tracking-[0.15em] uppercase inline-flex items-center gap-1.5 cursor-pointer"
            title="Open 10-second Executive Candidate Brief"
          >
            <FileBadge size={12} className="text-[var(--color-gold)]" />
            <span>Brief</span>
          </button>

          <a
            href="#contact"
            className="btn-gold-primary px-4 py-1.5 rounded-sm text-[11px] font-sans font-medium tracking-[0.12em] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={13} className="text-[var(--color-gold)]" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)]/80 hover:border-[var(--color-gold)] text-[var(--color-parchment)] hover:text-[var(--color-gold)] transition-all duration-300 cursor-pointer"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[44] w-[93%] royal-card rounded-sm p-6 flex flex-col gap-2 lg:hidden"
          >
            <CornerBrackets variant="architectural" size={14} inset={8} hoverExpand={false} />

            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.03 }}
                key={item.id}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between text-xs font-sans tracking-[0.18em] py-2.5 border-b border-[var(--color-gold)]/12 uppercase ${
                  activeId === item.id
                    ? 'text-[var(--color-gold)] font-medium'
                    : 'text-[var(--color-parchment)]/85 hover:text-[var(--color-gold)]'
                }`}
              >
                <span>{item.name}</span>
                <ChevronRight size={14} className="text-[var(--color-gold)]/70" />
              </motion.a>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenRecruiter?.();
                }}
                className="btn-gold-secondary py-2.5 rounded-sm text-[11px] font-sans tracking-wider uppercase cursor-pointer"
              >
                Executive Brief
              </button>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="btn-gold-primary py-2.5 rounded-sm text-center text-[11px] font-sans tracking-wider uppercase"
              >
                Let&apos;s Connect ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
