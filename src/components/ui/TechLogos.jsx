/**
 * Authentic multi-color SVG brand marks for engineering stack & project pills.
 * Zero external network/CDN dependencies; crisp at any DPI.
 */

const ALIAS_MAP = {
  react: 'react',
  'react.js': 'react',
  reactnative: 'react',
  'react native': 'react',
  springboot: 'springboot',
  'spring boot': 'springboot',
  ethers: 'solidity',
  'ethers.js': 'solidity',
  nextjs: 'nextjs',
  'next.js': 'nextjs',
  typescript: 'typescript',
  tailwind: 'tailwind',
  'tailwind css': 'tailwind',
  framer: 'framer',
  'framer motion': 'framer',
  'motion & gsap': 'framer',
  vite: 'vite',
  nodejs: 'nodejs',
  'node.js': 'nodejs',
  express: 'express',
  'express.js': 'express',
  python: 'python',
  fastapi: 'fastapi',
  flask: 'fastapi',
  java: 'java',
  mongodb: 'mongodb',
  postgresql: 'postgresql',
  aws: 'aws',
  'aws cloud': 'aws',
  'aws kms': 'aws',
  docker: 'docker',
  cicd: 'cicd',
  'github ci/cd': 'cicd',
  'github actions': 'cicd',
  vercel: 'vercel',
  'vercel edge': 'vercel',
  security: 'security',
  'dpdp / owasp': 'security',
  'aes-256': 'security',
  'ids/siem': 'security',
  'oauth2 / rbac': 'security',
  solidity: 'solidity',
  algorand: 'algorand',
  'algorand sdk': 'algorand',
  ipfs: 'ipfs',
  ai: 'ai',
  'applied ai': 'ai',
  'sentence transformers': 'ai',
  faiss: 'ai',
  'fever': 'ai',
  'scikit-learn': 'python',
  scapy: 'python',
};

function resolveTechId(idOrName = '') {
  const key = String(idOrName).trim().toLowerCase();
  return ALIAS_MAP[key] || 'ai';
}

export default function TechLogo({ id, className = 'w-[18px] h-[18px]' }) {
  const resolved = resolveTechId(id);
  const common = `${className} flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tech:scale-110`;

  switch (resolved) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#111111" stroke="#E5E7EB" strokeWidth="1.4" />
          <path d="M11.2 21.8V10.5L22.6 24.4" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.6 10.5V17.6" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
          <path d="M9 15.5H17M13 15.5V24.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M24.2 16.4C23 15.4 20.2 15.3 19.6 17C19 18.7 24.6 18.9 24.3 22.1C24 24.6 20.6 25.1 19 23.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path
            d="M16 7C11.7 7 9 9.1 8 13.4C9.6 11.3 11.4 10.5 13.5 11C14.7 11.3 15.6 12.2 16.5 13.1C18.1 14.7 19.9 16.5 23.9 16.5C28.2 16.5 30.9 14.4 31.9 10.1C30.3 12.2 28.5 13 26.4 12.5C25.2 12.2 24.3 11.3 23.4 10.4C21.8 8.8 20 7 16 7ZM8 16.5C3.7 16.5 1 18.6 0 22.9C1.6 20.8 3.4 20 5.5 20.5C6.7 20.8 7.6 21.7 8.5 22.6C10.1 24.2 11.9 26 15.9 26C20.2 26 22.9 23.9 23.9 19.6C22.3 21.7 20.5 22.5 18.4 22C17.2 21.7 16.3 20.8 15.4 19.9C13.8 18.3 12 16.5 8 16.5Z"
            transform="scale(0.88) translate(2, 1.5)"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'framer':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M7 4.5H25V12.5H16L7 4.5Z" fill="#00AAFF" />
          <path d="M7 12.5H16L25 20.5H7V12.5Z" fill="#0055FF" />
          <path d="M7 20.5H16V28.5L7 20.5Z" fill="#88DDFF" />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M27.5 6.8L16.6 27.6C16.3 28.2 15.5 28.2 15.2 27.6L4.5 6.8C4.1 6.1 4.7 5.3 5.5 5.4L16 7.3L26.5 5.4C27.3 5.3 27.9 6.1 27.5 6.8Z" fill="#646CFF" />
          <path d="M20.8 4.2L13.5 5.6L12.6 15.8L16.3 14.9L15.1 21.5L19.9 12.6L16.5 13.4L20.8 4.2Z" fill="#FFDD35" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z" fill="#5FA04E" />
          <path d="M12 20.2V11.8L20 20.2V11.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#1F1F1F" stroke="#F3E6C3" strokeWidth="1.2" />
          <text x="16" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            ex
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M15.8 4C11.2 4 11.4 6 11.4 8.3V11.5H16.2V12.6H8.6C5.9 12.6 4 14.3 4 17.6C4 20.9 5.9 22.4 8.6 22.4H11.2V19.2C11.2 16.9 12.9 15.1 15.4 15.1H20.4C22.2 15.1 23.4 13.8 23.4 12V7.6C23.4 5.5 21.6 4 15.8 4Z" fill="#3776AB" />
          <path d="M16.2 28C20.8 28 20.6 26 20.6 23.7V20.5H15.8V19.4H23.4C26.1 19.4 28 17.7 28 14.4C28 11.1 26.1 9.6 23.4 9.6H20.8V12.8C20.8 15.1 19.1 16.9 16.6 16.9H11.6C9.8 16.9 8.6 18.2 8.6 20V24.4C8.6 26.5 10.4 28 16.2 28Z" fill="#FFD43B" />
          <circle cx="13.4" cy="7.2" r="1.1" fill="#FFFFFF" />
          <circle cx="18.6" cy="24.8" r="1.1" fill="#1F2937" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#05998B" />
          <path d="M17.2 7.5L10.5 17.5H15.8L14.6 24.5L21.5 14.5H16.2L17.2 7.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M12.5 5.8C11.4 7.7 14.5 8.8 13.4 10.9M17.5 4.8C16.4 6.9 19.6 8.3 18.2 10.6" stroke="#E76F00" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.2 13.5H21.6V19.2C21.6 22.8 18.8 25.3 14.9 25.3C11 25.3 8.2 22.8 8.2 19.2V13.5Z" fill="#5382A1" />
          <path d="M21.6 15H24C25.5 15 26.4 16.1 26.4 17.5C26.4 19 25.3 20 23.8 20H21.6" stroke="#5382A1" strokeWidth="2" strokeLinecap="round" />
          <path d="M6.8 27.6H23.2" stroke="#E76F00" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'springboot':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M24.2 7.5C21.6 4.8 17.6 4.1 13.6 5.2C8.4 6.6 5 11.4 5.2 16.8C5.4 20.6 7.5 23.8 10.8 25.4C15.8 27.8 22.2 25.8 25.1 20.6C27.2 16.7 27.3 10.7 24.2 7.5Z" fill="#6DB33F" />
          <path d="M10.8 21.8C14.8 20.8 19.2 17.5 22.2 12.2C20.2 18.6 16.4 22.8 10.8 24.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="22.4" cy="21" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 3.5C16 3.5 22.8 10.2 22.8 17.1C22.8 22.4 19.3 25.6 16 27.4C12.7 25.6 9.2 22.4 9.2 17.1C9.2 10.2 16 3.5 16 3.5Z" fill="#47A248" />
          <path d="M16 3.5C16 3.5 22.8 10.2 22.8 17.1C22.8 22.4 19.3 25.6 16 27.4V3.5Z" fill="#59B55A" />
          <path d="M16 14.5V29" stroke="#C5E6C3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <ellipse cx="16" cy="9" rx="10" ry="4.3" fill="#336791" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M6 9V22.5C6 24.9 10.5 26.8 16 26.8C21.5 26.8 26 24.9 26 22.5V9" fill="#336791" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M6 15.8C6 18.2 10.5 20 16 20C21.5 20 26 18.2 26 15.8" stroke="#93C5FD" strokeWidth="1.2" />
        </svg>
      );

    case 'aws':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <text x="16" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800" fontFamily="sans-serif">
            AWS
          </text>
          <path d="M6.5 20.5C12.2 24.8 19.8 24.8 25.5 20.5" stroke="#FF9900" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M22.8 19.6L26 20.4L24.5 23.4" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <rect x="6" y="13.2" width="3.8" height="3.2" rx="0.5" fill="#38BDF8" />
          <rect x="10.8" y="13.2" width="3.8" height="3.2" rx="0.5" fill="#38BDF8" />
          <rect x="15.6" y="13.2" width="3.8" height="3.2" rx="0.5" fill="#38BDF8" />
          <rect x="10.8" y="9" width="3.8" height="3.2" rx="0.5" fill="#60A5FA" />
          <rect x="15.6" y="9" width="3.8" height="3.2" rx="0.5" fill="#60A5FA" />
          <path d="M4.2 18.2H23.6C25.4 18.2 26.8 17 28 15.6C27 22.8 21.8 26.4 14.8 26.4C8.2 26.4 4.2 23 4.2 18.2Z" fill="#2496ED" />
        </svg>
      );

    case 'cicd':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <circle cx="9" cy="8.2" r="3" fill="#2088FF" />
          <circle cx="9" cy="23.8" r="3" fill="#2088FF" />
          <circle cx="23.5" cy="16" r="3" fill="#34D399" />
          <path d="M9 11.2V20.8M11.6 9.8L20.8 14.7M11.6 22.2L20.8 17.3" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 5.5L28 26.5H4L16 5.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'security':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 4L26 8.2V15.5C26 21.8 21.6 26.6 16 28.2C10.4 26.6 6 21.8 6 15.5V8.2L16 4Z" fill="#D4AF37" fillOpacity="0.22" stroke="#D4AF37" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11.8 16.2L14.6 19L20.4 13.2" stroke="#34D399" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'solidity':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 3.5L23.5 14L16 17.8L8.5 14L16 3.5Z" fill="#8C9EFF" />
          <path d="M16 3.5L23.5 14L16 17.8V3.5Z" fill="#627EEA" />
          <path d="M8.5 18L16 28.5L23.5 18L16 21.8L8.5 18Z" fill="#8C9EFF" />
          <path d="M16 21.8V28.5L23.5 18L16 21.8Z" fill="#627EEA" />
        </svg>
      );

    case 'algorand':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M6.2 25.5L15.4 6.5H19.4L25.8 25.5H21.8L19.6 18.8L15.5 25.5H11.5L17.6 14.2L16.3 10.2L10.1 25.5H6.2Z" fill="#00E5B4" />
        </svg>
      );

    case 'ipfs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z" fill="#65C2CB" fillOpacity="0.22" stroke="#65C2CB" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 4V16M16 16L26.5 10M16 16L5.5 10M16 16V28" stroke="#65C2CB" strokeWidth="1.6" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={common} aria-hidden="true">
          <path
            d="M16 3.5L18.9 11.4L26.8 14.3L18.9 17.2L16 25.1L13.1 17.2L5.2 14.3L13.1 11.4L16 3.5Z"
            fill="#F6E7C1"
          />
          <circle cx="24.5" cy="7.5" r="2" fill="#D4AF37" />
          <circle cx="7.5" cy="23.5" r="1.8" fill="#A855F7" />
        </svg>
      );
  }
}
