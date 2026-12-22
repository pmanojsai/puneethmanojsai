export const projectsData = [
  {
    id: "ojas-raksha",
    title: "Ojas Raksha",
    subtitle: "DPDP-Compliant Healthcare Consent Platform",
    role: "Lead Architect & Developer",
    category: "Web3 & Security",
    coverImage: "/projects/ojas-raksha.jpg",
    featured: true,
    desc: "A decentralized healthcare consent platform designed to give patients complete authority over medical record access through blockchain-based consent workflows and encrypted IPFS storage.",
    problem: "Traditional healthcare systems suffer from fragmented data access, centralized security risks, and a lack of patient consent tracking compliant with modern privacy regulations like DPDP.",
    solution: "Ojas Raksha combines React, Node.js, Solidity smart contracts, and decentralized IPFS storage to enforce role-based access control, cryptographic key management, and tamper-evident audit logs.",
    engineeringHighlights: [
      "Provisional patent filed for healthcare consent & decentralized audit architecture",
      "DPDP (Digital Personal Data Protection) compliant consent revocation & access grant workflows",
      "AES-256 data encryption with AWS KMS key management for sensitive medical records",
      "Decentralized IPFS integration with Solidity smart contract authorization hooks",
      "Role-based access controls supporting Patients, Doctors, Hospitals, and Auditors"
    ],
    tech: ["React.js", "Node.js", "Express.js", "Solidity", "IPFS", "MongoDB", "AES-256", "AWS KMS"],
    architectureDiagram: {
      steps: [
        { label: "User / Patient", sub: "React Interface" },
        { label: "API Gateway", sub: "Node.js & Express" },
        { label: "Consent Engine", sub: "Role-Based Logic & AWS KMS" },
        { label: "Smart Contracts", sub: "Solidity Audit Ledger" },
        { label: "Encrypted Storage", sub: "IPFS Cluster & MongoDB" }
      ]
    },
    github: "https://github.com/pmanojsai",
    live: "https://ojasraksha.vercel.app"
  },
  {
    id: "hexa-ai",
    title: "Hexa AI Assistant",
    subtitle: "Intelligent Conversational & Automation Agent",
    role: "AI Developer",
    category: "AI & Automation",
    coverImage: "/projects/hexa-ai.jpg",
    featured: false,
    desc: "An intelligent AI assistant built to streamline complex workflows, query processing, and automated productivity tasks through custom model orchestration.",
    problem: "Users often struggle with context retention and multi-step tool execution when using standard conversational AI APIs.",
    solution: "Engineered a Python/Flask orchestration backend paired with a custom React interface to handle tool calling, workspace context, and real-time streaming responses.",
    engineeringHighlights: [
      "Custom prompt orchestration middleware supporting model context window management",
      "Flask backend handling asynchronous request queues and streaming API responses",
      "Tool-calling hooks for external API webhooks and data retrieval",
      "Clean dark-mode interface designed for high readability"
    ],
    tech: ["Python", "Flask", "OpenAI API", "NLP", "React.js", "Tailwind CSS"],
    github: "https://github.com/pmanojsai",
    live: "#"
  },
  {
    id: "klef-ieee",
    title: "KLEF IEEE Website",
    subtitle: "Official Student Branch Digital Platform",
    role: "Web Master & Graphic Designer",
    category: "Full-Stack Web",
    coverImage: "/projects/klef-ieee.jpg",
    featured: false,
    desc: "Official web portal for the IEEE Student Branch at KL University, managing student registrations, technical announcements, and conference events.",
    problem: "The student branch required a centralized, high-concurrency platform to manage event registrations, announce symposiums, and maintain brand identity.",
    solution: "Designed and deployed a responsive React & Tailwind website with GitHub Actions CI/CD workflows and automated registration management.",
    engineeringHighlights: [
      "Built for 1000+ active student branch members and event attendees",
      "Dynamic event logbook and automated registration management",
      "CI/CD deployment via GitHub Actions & Vercel edge network",
      "Responsive design with accessibility focus"
    ],
    tech: ["React.js", "Tailwind CSS", "Vercel", "GitHub Actions", "Framer Motion"],
    github: "https://github.com/pmanojsai",
    live: "https://ieee-website-kohl.vercel.app"
  },
  {
    id: "aiqsec",
    title: "AIQSec Conference",
    subtitle: "AI & Quantum Security International Portal",
    role: "Tech Lead",
    category: "Conference Architecture",
    coverImage: "/projects/aiqsec.jpg",
    featured: false,
    desc: "Official international conference portal specialized in AI and Quantum Cryptographic Security, managing delegate registrations and paper submissions.",
    problem: "High-profile international conferences require structured manuscript submission workflows and clear track schedules.",
    solution: "Architected a lightweight Vite & Tailwind platform with interactive schedule timelines and paper tracking.",
    engineeringHighlights: [
      "Manuscript tracking and peer-review submission workflow UI",
      "Interactive timeline schedules for keynote tracks and paper sessions",
      "GSAP scroll animations highlighting quantum security research domains"
    ],
    tech: ["Vite", "Tailwind CSS", "Framer Motion", "GSAP ScrollTrigger"],
    github: "https://github.com/pmanojsai",
    live: "#"
  },
  {
    id: "ai-cqcom",
    title: "AI-CQCom Congress",
    subtitle: "Cyber Quantum Communications Platform",
    role: "Architect & Developer",
    category: "Full-Stack Web",
    coverImage: "/projects/ai-cqcom.jpg",
    featured: false,
    desc: "Registry and manuscript hub built for the AI & Cyber Quantum Communications Congress handling delegate access and schedule tracking.",
    problem: "Needed a reliable, fast-loading registry capable of managing high traffic spikes during peak registration windows.",
    solution: "Developed a React frontend connected to PostgreSQL database services with optimized asset loading.",
    engineeringHighlights: [
      "PostgreSQL integration for delegate and manuscript record management",
      "Optimized asset loading and smooth scroll transitions",
      "Responsive layout optimized across desktop and mobile devices"
    ],
    tech: ["React.js", "Tailwind CSS", "GSAP Animations", "PostgreSQL"],
    github: "https://github.com/pmanojsai",
    live: "#"
  }
];
