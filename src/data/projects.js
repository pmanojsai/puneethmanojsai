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
      "Provisional Patent Filed (2026) & Published International Conference Research Paper (Dec 2026)",
      "DPDP (Digital Personal Data Protection) compliant consent revocation & access grant workflows",
      "AES-256 envelope encryption with unique DEKs per record and AWS KMS key management",
      "Wallet-signature & nonce-based auth with Solidity grantConsent(), revokeConsent(), and verifyAccess()",
      "10+ role-based dashboards supporting Patients, Doctors, Hospitals, and Admins"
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
    id: "verdict",
    title: "Verdict",
    subtitle: "Evidence-Based AI Claim Verification",
    role: "AI Systems & Full-Stack Developer",
    category: "AI & Multi-Agent NLP",
    coverImage: "/projects/verdict.jpg",
    featured: false,
    desc: "Verdict is an AI-powered claim verification platform that combines semantic evidence retrieval and multi-agent debate to verify factual claims. Grounded in Yilun Du et al. — Improving Factuality and Reasoning in Language Models through Multiagent Debate (ICML 2024).",
    problem: "Single-LLM claim verification struggles with ungrounded reasoning, low precision (42.3% on 50 FEVER claims), and opaque verdict generation.",
    solution: "Engineered a FastAPI and Sentence-BERT + FAISS retrieval backend paired with two AI agents debating across three rounds before an impartial Judge renders a transparent verdict—boosting FEVER accuracy to 74.0% and F1-Score to 73.2%.",
    architectureDiagram: {
      steps: [
        { label: "Claim", sub: "FEVER Input Query" },
        { label: "Evidence Retrieval", sub: "Sentence-BERT + FAISS" },
        { label: "2 AI Agents", sub: "3 Debate Rounds" },
        { label: "Judge", sub: "Grounded Synthesis" },
        { label: "Final Verdict", sub: "Transparent Ruling" }
      ]
    },
    researchMeta: {
      paper: "Yilun Du et al. — Improving Factuality and Reasoning in Language Models through Multiagent Debate (ICML 2024)",
      goal: "To study whether combining retrieved evidence with multi-agent debate can improve the reliability and transparency of AI-based claim verification.",
      dataset: "FEVER (50 Claims)",
      conditions: [
        { name: "Single LLM", desc: "Direct claim verification" },
        { name: "Debate Only", desc: "2 agents with 3 debate rounds" },
        { name: "Evidence + Debate", desc: "Retrieved evidence with multi-agent debate" }
      ]
    },
    benchmarks: [
      {
        title: "Verification Results — 50 FEVER Claims",
        headers: ["Method", "Accuracy", "Precision", "Recall", "F1-Score"],
        highlightRow: 2,
        rows: [
          ["Single LLM", "60.0%", "42.3%", "58.8%", "48.6%"],
          ["Debate Only", "60.0%", "45.6%", "58.8%", "49.3%"],
          ["Evidence + Debate", "74.0%", "80.6%", "74.3%", "73.2%"]
        ]
      },
      {
        title: "Evidence Retrieval Results",
        headers: ["Retrieval Method", "Hit@1", "Hit@3", "Hit@5"],
        highlightRow: 2,
        rows: [
          ["TF-IDF", "35.7%", "50.0%", "54.3%"],
          ["BM25", "35.7%", "51.4%", "57.1%"],
          ["Sentence-BERT + FAISS", "40.0%", "52.9%", "55.7%"]
        ]
      }
    ],
    engineeringHighlights: [
      "Based on Yilun Du et al. — Multiagent Debate (ICML 2024) for grounded factuality",
      "3 evaluated experiment modes: Single LLM, Debate Only, and Evidence + Debate",
      "Evidence + Debate lifts FEVER F1-Score from 48.6% to 73.2% and Precision from 42.3% to 80.6%",
      "Benchmarked TF-IDF, BM25, and Sentence-BERT + FAISS (40.0% Hit@1, 52.9% Hit@3, 55.7% Hit@5)"
    ],
    tech: ["Python", "FastAPI", "Sentence Transformers", "FAISS", "React", "TypeScript", "Vite", "Tailwind CSS", "FEVER"],
    github: "https://github.com/GVLNeha6/verdict",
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
      "Supporting 800+ user interactions across event registrations and technical symposiums",
      "Dynamic event logbook and automated registration management",
      "CI/CD deployment via GitHub Actions & Vercel edge network",
      "Responsive design with accessibility focus"
    ],
    tech: ["React.js", "Tailwind CSS", "Vercel", "GitHub Actions", "Framer Motion"],
    github: "https://github.com/pmanojsai/ieee-website",
    live: "https://ieee-website-kohl.vercel.app"
  },
  {
    id: "aicsdf-2026",
    title: "AICSDF-2026",
    subtitle: "Springer International Conference — AI, Cyber Security & Digital Forensics",
    role: "Conference Portal Architect & Lead",
    category: "Springer Conference Platform",
    coverImage: "/projects/aicsdf-2026.jpg",
    featured: false,
    desc: "Official hybrid international conference portal for AICSDF-2026 organized by the CSIT Department at KLH University (Oct 23–24, 2026, Hyderabad), advancing research across AI, Cybersecurity, and Digital Forensics with Springer LNCS paper workflows.",
    problem: "Coordinating an international hybrid Springer conference required clear author submission milestones, Springer LNCS LaTeX templates, 12+ research scope domains, and global Technical Advisory Committee visibility.",
    solution: "Engineered a responsive React + Vite portal unifying Call for Papers guidelines, Springer LNCS template delivery, technical tracks, international/national committee directories, and tiered hybrid registration.",
    architectureDiagram: {
      steps: [
        "Call for Papers & 12 Topics",
        "Springer LNCS Template",
        "Peer Review (Aug 15)",
        "Camera-Ready (Sep 01)",
        "Hybrid Event (Oct 23–24)"
      ]
    },
    engineeringHighlights: [
      "6 focus domains spanning Artificial Intelligence & ML, Network Security & Cryptography, Digital Forensics & Incident Response, Big Data & Privacy, Blockchain & Web3, and Quantum Computing",
      "Integrated Springer LNCS LaTeX template workflow with tracked submission milestones (Submission Jul 01, Acceptance Aug 15, Camera-Ready Sep 01, Conference Oct 23–24, 2026)",
      "International & National Technical Advisory Committee directory spanning researchers across Southampton UK/Malaysia, University of Perugia, Columbus State, and premier NITs",
      "Hybrid registration fee matrix (Academic, Non-Member, Student, and Virtual tiers) paired with KLH University Bowrampet Campus map integration"
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "",
    live: "https://springer-csit-conference.vercel.app"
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
  }
];
