
"use client";

import { useForm, ValidationError } from "@formspree/react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { motion, AnimatePresence } from "framer-motion";
// import ArchitectureExplorer from "./components/ArchitectureExplorer";
// import ParticleBackground from "./components/ParticleBackground";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  BrainCircuit,
  Bot,
  Database,
  Code2,
  ExternalLink,
  Sparkles,
  Menu,
  X,
  ChevronRight,
  Terminal,
  Send,
  CheckCircle2,
  Layers,
  Download,
  Sun,
  Moon,
  Award,
  GraduationCap,
  BriefcaseBusiness,
  // Github,
  // Linkedin,
} from "lucide-react";

/* =========================================
   PERSONAL INFORMATION
========================================= */

const profileImage =
  "https://lh3.googleusercontent.com/a/ACg8ocI5y-hVVYRhlAFxiyVuG4X8H_QMUb3_vfHG-Z9bY3QKglKBAzXxuQ=s600-c-no";

const github = "https://github.com/Husbannasir";

const linkedin =
  "https://www.linkedin.com/in/husban-nasir-770954246/";

const email = "husbannasir@gmail.com";

const cvPath = "/Husban_cv%20(1).pdf";

/* =========================================
   ANIMATION
========================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

/* =========================================
   NAVIGATION
========================================= */

const nav = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
];

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    number: "01",
    name: "KaamWala AI",
    type: "AI-powered service marketplace",
    description:
      "A service marketplace concept combining intelligent assistance with provider discovery, bookings and dynamic pricing.",
    stack: ["Python", "FastAPI", "React", "Gemini API"],
    github: "https://github.com/Husbannasir/Kaam_wala-_ai",
    accent: "cyan",
    category: "AI",
    problem:
      "Finding reliable service providers and managing service bookings can involve multiple disconnected steps.",
    solution:
      "KaamWala AI explores a unified marketplace experience with AI-powered assistance, provider discovery and booking workflows.",
    implementation: [
      "React-based frontend experience",
      "FastAPI backend and REST API integration",
      "Gemini API integration for AI-powered functionality",
      "Service discovery and booking workflow concepts",
    ],
    highlights: [
      "Separate frontend and backend responsibilities",
      "REST API integration between React and FastAPI",
      "Gemini-powered assistance within the marketplace concept",
      "Provider discovery and booking-oriented user flows",
    ],
    outcome:
      "A practical exploration of combining AI application development with a service marketplace.",
  },
  {
    number: "02",
    name: "SmartBin",
    type: "AI-powered smart waste management",
    description:
      "An IoT-enabled waste management system designed to monitor bin status and support smarter collection workflows.",
    stack: ["Flutter", "Firebase", "ESP32", "IoT"],
    github: "https://github.com/Husbannasir/Smart-waste-Bin",
    accent: "violet",
    category: "IoT",
    problem:
      "Traditional waste collection systems can lack timely visibility into the filling status of individual waste bins.",
    solution:
      "SmartBin explores connected waste-bin monitoring with a mobile application and an IoT sensor-based setup.",
    implementation: [
      "Flutter and Dart mobile application",
      "Firebase authentication and database integration",
      "ESP32-based sensor integration",
      "Bin status monitoring and management dashboard",
    ],
    highlights: [
      "ESP32 with HC-SR04 ultrasonic distance sensing",
      "Firebase authentication and cloud data services",
      "Flutter mobile application for bin monitoring",
      "Admin views for bins, sweepers, companies and reports",
    ],
    outcome:
      "An academic project exploring how connected devices and software can support smarter waste management.",
  },
  {
    number: "03",
    name: "Customer Sentiment Analysis",
    type: "NLP and text analytics",
    description:
      "A text analytics project that collects and processes customer feedback to explore sentiment and recurring themes.",
    stack: ["Python", "NLTK", "BeautifulSoup", "Pandas"],
    github:
      "https://github.com/Husbannasir/Customer-Sentiment-Analysis-Project",
    accent: "blue",
    category: "Data",
    problem:
      "Customer feedback contains useful opinions, but extracting patterns from unstructured text can be challenging.",
    solution:
      "This project applies text processing and sentiment analysis techniques to explore customer feedback.",
    implementation: [
      "Web data collection using BeautifulSoup",
      "Text preprocessing with Python and NLTK",
      "Data handling and analysis with Pandas",
      "Sentiment exploration and text visualization",
    ],
    highlights: [
      "Web data collection with BeautifulSoup",
      "Text preprocessing with NLTK",
      "Structured data handling with Pandas",
      "Sentiment exploration and visual summaries",
    ],
    outcome:
      "Hands-on experience with text analytics, data processing and NLP fundamentals.",
  },
  {
    number: "04",
    name: "Phishing Website Detection",
    type: "Machine learning and security",
    description:
      "A machine learning approach to classifying potentially malicious websites, with model interpretation using SHAP.",
    stack: ["Python", "Scikit-learn", "Random Forest", "SHAP"],
    github:
      "https://github.com/Husbannasir/Phishing-Website-Detection",
    accent: "pink",
    category: "AI",
    problem:
      "Phishing websites can imitate legitimate websites and create security risks for users.",
    solution:
      "A machine learning classification approach to identify potentially suspicious websites.",
    implementation: [
      "Python-based data preparation",
      "Random Forest classification",
      "Model development with Scikit-learn",
      "Model interpretation using SHAP",
    ],
    highlights: [
      "Supervised binary classification workflow",
      "Random Forest model built with Scikit-learn",
      "Feature preparation using Python",
      "SHAP-based model interpretation",
    ],
    outcome:
      "Practical exposure to supervised machine learning and model explainability.",
  },
];

/* =========================================
   SKILLS
========================================= */

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    category: "AI",
    items: [
      "Machine Learning",
      "NLP",
      "LLMs",
      "Generative AI",
      "RAG fundamentals",
      "Scikit-learn",
    ],
  },
  {
    icon: Bot,
    title: "AI Application Development",
    category: "AI",
    items: [
      "Gemini API",
      "AI Agent concepts",
      "Prompt Engineering",
      "FastAPI",
      "REST APIs",
    ],
  },
  {
    icon: Code2,
    title: "Software Development",
    category: "Development",
    items: [
      "Python",
      "React.js",
      "JavaScript",
      "Flutter / Dart",
      "Firebase",
    ],
  },
  {
    icon: Database,
    title: "Data & Analytics",
    category: "Data",
    items: [
      "SQL",
      "Pandas",
      "NumPy",
      "Power BI",
      "Data Cleaning",
    ],
  },
];

/* =========================================
   CERTIFICATIONS
========================================= */

const certifications = [
  {
    title: "Certified Data Scientist",
    organization: "NED University / PITP",
    description:
      "Professional training in data science, Python, data analysis and machine learning fundamentals.",
    period: "Professional Training",
    icon: BrainCircuit,
  },
];

/* =========================================
   SOCIAL ICONS
========================================= */

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

/* =========================================
   TERMINAL
========================================= */

type TerminalLine = {
  command: string;
  output: string[];
};

const terminalCommands: Record<string, string[]> = {
  help: [
    "Available commands:",
    "",
    "about      - Learn about Husban",
    "skills     - View technical skills",
    "projects   - Explore selected projects",
    "experience - View professional journey",
    "contact    - Get contact information",
    "github     - Open GitHub profile",
    "linkedin   - Open LinkedIn profile",
    "architecture - Explore project architecture",
    "clear      - Clear terminal",
  ],
  about: [
    "Husban Nasir",
    "AI Engineer | Software Engineering Graduate",
    "",
    "Focused on AI application development,",
    "machine learning and practical software solutions.",
    "Location: Karachi, Pakistan.",
  ],
  skills: [
    "Python",
    "Machine Learning",
    "NLP and LLM fundamentals",
    "FastAPI and REST APIs",
    "React.js and JavaScript",
    "SQL, Pandas and Power BI",
    "Flutter and Firebase",
  ],
  architecture: [
    "Open a project case study to explore its architecture.",
    "Select KaamWala AI, SmartBin, Sentiment Analysis or Phishing Detection.",
  ],
  projects: [
    "01 - KaamWala AI",
    "02 - SmartBin",
    "03 - Customer Sentiment Analysis",
    "04 - Phishing Website Detection",
    "",
    "Visit the Projects section for details.",
  ],
  experience: [
    "UBL - Data Science & AI Intern",
    "Python, SQL, data cleaning and analysis",
    "Power BI and introductory ML workflows",
    "",
    "BS Software Engineering",
    "University of Karachi - UBIT (2022-2025)",
  ],
  contact: [
    `Email: ${email}`,
    "Location: Karachi, Pakistan",
    "",
    "Use the contact section to send a message.",
  ],
};

/* =========================================
   HOME COMPONENT
========================================= */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");

  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [themeLoaded, setThemeLoaded] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<(typeof projects)[number] | null>(null);

  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<
    TerminalLine[]
  >([]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formState, handleFormSubmit] = useForm("moedoywe");

  /* =========================================
     CUSTOM PRELOADER
  ========================================= */

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1050);
    return () => window.clearTimeout(timer);
  }, []);

  /* =========================================
     THEME PREFERENCE
  ========================================= */

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }

    setThemeLoaded(true);
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;

    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme, themeLoaded]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "dark" ? "light" : "dark"
    );
  };

  /* =========================================
     ACTIVE NAVBAR + SCROLL PROGRESS
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    const sections = [
      document.getElementById("home"),
      ...nav.map((item) =>
        document.getElementById(item.toLowerCase())
      ),
    ].filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  /* =========================================
     TERMINAL AUTOSCROLL
  ========================================= */

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [terminalHistory]);

  /* =========================================
     CASE STUDY MODAL
  ========================================= */

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  /* =========================================
     TERMINAL HANDLER
  ========================================= */

  const runTerminalCommand = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const command = terminalInput.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    if (command === "github" || command === "linkedin") {
      const destination =
        command === "github" ? github : linkedin;

      window.open(destination, "_blank", "noopener,noreferrer");

      setTerminalHistory((previous) => [
        ...previous,
        {
          command,
          output: [`Opening ${command} profile...`],
        },
      ]);

      setTerminalInput("");
      return;
    }

    const output = terminalCommands[command] ?? [
      `Command not found: ${command}`,
      "Type 'help' to see available commands.",
    ];

    setTerminalHistory((previous) => [
      ...previous,
      { command, output },
    ]);

    setTerminalInput("");
  };

  const executeTerminalShortcut = (command: string) => {
    if (command === "clear") {
      setTerminalHistory([]);
      return;
    }

    const output = terminalCommands[command];

    if (!output) return;

    setTerminalHistory((previous) => [
      ...previous,
      { command, output },
    ]);
  };

  /* =========================================
     SKILL FILTER
  ========================================= */

  const filteredSkills =
    activeFilter === "All"
      ? skillGroups
      : skillGroups.filter(
          (group) => group.category === activeFilter
        );

  /* =========================================
     CONTACT FORM
  ========================================= */

  const updateContactField = (
    field: keyof typeof contactForm,
    value: string
  ) => {
    setContactForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <main
      data-theme={theme}
      className={`portfolio-main min-h-screen overflow-hidden selection:bg-cyan-300/25 ${
        theme === "dark"
          ? "bg-[#070b12] text-slate-100 selection:text-white"
          : "bg-slate-50 text-slate-900 selection:text-slate-900"
      }`}
    >
      {/* THEME STYLES */}

      <style jsx global>{`
        .portfolio-main {
          --page-bg: #070b12;
          --surface: rgba(15, 23, 42, 0.72);
          --surface-solid: #101827;
          --surface-soft: rgba(30, 41, 59, 0.55);
          --text-primary: #f1f5f9;
          --text-secondary: #a6b3c5;
          --text-muted: #8492a6;
          --border-color: rgba(148, 163, 184, 0.16);
          --accent: #67e8f9;
          --accent-strong: #22d3ee;
          --input-bg: rgba(15, 23, 42, 0.8);
          color: var(--text-primary);
          background: var(--page-bg);
          transition: background 0.3s ease, color 0.3s ease;
        }

        .portfolio-main[data-theme="light"] {
          --page-bg: #f7f9fc;
          --surface: rgba(255, 255, 255, 0.88);
          --surface-solid: #ffffff;
          --surface-soft: #eef3f9;
          --text-primary: #172033;
          --text-secondary: #526176;
          --text-muted: #6b7a90;
          --border-color: rgba(51, 65, 85, 0.14);
          --accent: #0891b2;
          --accent-strong: #0e7490;
          --input-bg: #ffffff;
        }

        .portfolio-main[data-theme="light"] .site-header {
          background: rgba(255, 255, 255, 0.86);
          border-color: var(--border-color);
        }

        .portfolio-main[data-theme="light"] .brand-mark,
        .portfolio-main[data-theme="light"] .nav-link,
        .portfolio-main[data-theme="light"] .mobile-menu,
        .portfolio-main[data-theme="light"] .mobile-nav a {
          color: var(--text-primary);
        }

        .portfolio-main[data-theme="light"] .nav-link.active,
        .portfolio-main[data-theme="light"] .mobile-nav a.active {
          color: var(--accent-strong);
        }

        .portfolio-main[data-theme="light"] .hero-title,
        .portfolio-main[data-theme="light"] .section-title,
        .portfolio-main[data-theme="light"] .project-main h3,
        .portfolio-main[data-theme="light"] .timeline-content h3 {
          color: #172033;
        }

        .portfolio-main[data-theme="light"] .hero-copy,
        .portfolio-main[data-theme="light"] .section-intro,
        .portfolio-main[data-theme="light"] .about-main p,
        .portfolio-main[data-theme="light"] .project-main p,
        .portfolio-main[data-theme="light"] .timeline-content p {
          color: #526176;
        }

        .portfolio-main[data-theme="light"] .portrait-card,
        .portfolio-main[data-theme="light"] .about-glass-card,
        .portfolio-main[data-theme="light"] .skill-card,
        .portfolio-main[data-theme="light"] .terminal-window,
        .portfolio-main[data-theme="light"] .project-row,
        .portfolio-main[data-theme="light"] .case-modal,
        .portfolio-main[data-theme="light"] .contact-panel,
        .portfolio-main[data-theme="light"] .certification-card {
          background: var(--surface-solid);
          border-color: var(--border-color);
          color: var(--text-primary);
          box-shadow: 0 15px 45px rgba(15, 23, 42, 0.06);
        }

        .portfolio-main[data-theme="light"] .portrait-caption,
        .portfolio-main[data-theme="light"] .about-card-number,
        .portfolio-main[data-theme="light"] .project-number,
        .portfolio-main[data-theme="light"] .timeline-date,
        .portfolio-main[data-theme="light"] .social-caption {
          color: var(--text-muted);
        }

        .portfolio-main[data-theme="light"] .portrait-caption strong,
        .portfolio-main[data-theme="light"] .about-glass-card h3,
        .portfolio-main[data-theme="light"] .skill-card h3,
        .portfolio-main[data-theme="light"] .certification-card h3 {
          color: var(--text-primary);
        }

        .portfolio-main[data-theme="light"] .skill-tags span,
        .portfolio-main[data-theme="light"] .project-stack span,
        .portfolio-main[data-theme="light"] .timeline-tags span {
          background: #edf3f8;
          color: #40516a;
          border-color: #e1e8f0;
        }

        .portfolio-main[data-theme="light"] .secondary-button,
        .portfolio-main[data-theme="light"] .skill-filter,
        .portfolio-main[data-theme="light"] .terminal-shortcuts button {
          color: #334155;
          background: #ffffff;
          border-color: #dbe4ee;
        }

        .portfolio-main[data-theme="light"] .skill-filter.selected {
          background: #e0f7fc;
          color: #08758b;
          border-color: #9ee7f4;
        }

        .portfolio-main[data-theme="light"] .terminal-body {
          color: #dbeafe;
        }

        .portfolio-main[data-theme="light"] .contact-section,
        .portfolio-main[data-theme="light"] .site-footer {
          background: #f0f4f9;
          color: var(--text-primary);
        }

        .portfolio-main[data-theme="light"] .contact-panel p,
        .portfolio-main[data-theme="light"] .contact-location,
        .portfolio-main[data-theme="light"] .contact-social {
          color: var(--text-secondary);
        }

        .portfolio-main[data-theme="light"] .contact-form input,
        .portfolio-main[data-theme="light"] .contact-form textarea {
          background: #f8fafc;
          color: #172033;
          border-color: #dbe4ee;
        }

        .portfolio-main[data-theme="light"] .contact-form input::placeholder,
        .portfolio-main[data-theme="light"] .contact-form textarea::placeholder {
          color: #94a3b8;
        }

        .portfolio-main[data-theme="light"] .mobile-nav {
          background: #ffffff;
          border-color: var(--border-color);
        }

        .portfolio-main[data-theme="light"] .case-modal-backdrop {
          background: rgba(15, 23, 42, 0.55);
        }

        .portfolio-main[data-theme="light"] .case-study-block p,
        .portfolio-main[data-theme="light"] .case-study-block li,
        .portfolio-main[data-theme="light"] .case-description {
          color: var(--text-secondary);
        }

        .theme-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-width: 42px;
          height: 42px;
          padding: 0 12px;
          border: 1px solid var(--border-color);
          border-radius: 999px;
          background: var(--surface);
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .theme-toggle:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-1px);
        }

        .theme-toggle-label {
          font-size: 12px;
          font-weight: 600;
        }

        .certifications-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-top: 42px;
        }

        .certification-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 26px;
          border: 1px solid var(--border-color);
          border-radius: 18px;
          background: var(--surface);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .certification-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent);
        }

        .certification-icon {
          display: grid;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          place-items: center;
          border: 1px solid rgba(34, 211, 238, 0.2);
          border-radius: 14px;
          background: rgba(34, 211, 238, 0.09);
          color: var(--accent);
        }

        .certification-card h3 {
          margin: 0 0 8px;
          font-size: 17px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .certification-card p {
          margin: 0 0 12px;
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.7;
        }

        .certification-meta {
          color: var(--text-muted);
          font-size: 12px;
          letter-spacing: 0.04em;
        }

        @media (max-width: 700px) {
          .theme-toggle-label {
            display: none;
          }

          .certifications-grid {
            grid-template-columns: 1fr;
          }

          .certification-card {
            padding: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-main *,
          .portfolio-main *::before,
          .portfolio-main *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* CUSTOM PRELOADER */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="portfolio-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            aria-label="Loading portfolio"
            role="status"
          >
            <div className="preloader-mark">HN<span>.</span></div>
            <div className="preloader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.85, ease: "easeInOut" }} /></div>
            <p>INITIALIZING PORTFOLIO</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND */}
      {/* <ParticleBackground /> */}

      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="grid-overlay" />
      </div>

      {/* SCROLL PROGRESS */}

      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* NAVIGATION */}

      <header className="site-header">
        <nav className="modern-nav" aria-label="Main navigation">
          <a
            href="#home"
            className="brand-mark"
            onClick={closeMobileMenu}
          >
            HN<span>.</span>
          </a>

          <div className="nav-links">
            {nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link ${
                  activeSection === item.toLowerCase()
                    ? "active"
                    : ""
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}
              <span className="theme-toggle-label">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>

            <a href="#contact" className="nav-contact">
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {nav.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={
                    activeSection === item.toLowerCase()
                      ? "active"
                      : ""
                  }
                  onClick={closeMobileMenu}
                >
                  {item}
                  <ChevronRight size={16} />
                </a>
              ))}

              <button
                type="button"
                className="theme-toggle mobile-theme-toggle"
                onClick={toggleTheme}
              >
                {theme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
                {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              </button>

              <a
                href="#contact"
                className="mobile-contact"
                onClick={closeMobileMenu}
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}

      <section
        id="home"
        className="hero-section relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1.15fr_.85fr] lg:px-10 lg:pb-32 lg:pt-24"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div className="eyebrow">
            <span className="status-dot" />
            AI ENGINEER
            <span className="eyebrow-divider" />
            KARACHI, PAKISTAN
          </div>

          <h1 className="hero-title mt-7">
            Building useful
            <br />
            <span>intelligence</span>
            <br />
            into real products.
          </h1>

          <p className="hero-copy mt-7 max-w-2xl">
            I'm <strong>Husban Nasir</strong>, a Software
            Engineering graduate focused on AI application
            development, machine learning and practical
            software solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="primary-button">
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a
              href={cvPath}
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              View My CV
              <ExternalLink size={15} />
            </a>

            <a
              href={cvPath}
              download="Husban-Nasir-CV.pdf"
              className="secondary-button"
            >
              Download CV
              <Download size={15} />
            </a>
          </div>

          <div className="hero-socials mt-10 flex items-center gap-5">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GitHubIcon size={20} />
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>

            <a href={`mailto:${email}`} aria-label="Email">
              <Mail size={19} />
            </a>

            <span className="social-caption">
              Open to relevant opportunities
            </span>
          </div>
        </motion.div>

        <motion.div
          className="portrait-wrap"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="portrait-orbit orbit-a" />
          <div className="portrait-orbit orbit-b" />

          <div className="portrait-card">
            <div className="portrait-topline">
              <span>PROFILE / 001</span>
              <Sparkles size={15} />
            </div>

            <div className="portrait-image-frame">
              <img
                src={profileImage}
                alt="Husban Nasir - AI Engineer"
                className="portrait-image"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="portrait-caption">
              <div>
                <strong>Husban Nasir</strong>
                <span>AI Engineer · Software Engineering</span>
              </div>
              <span className="portrait-index">HN/25</span>
            </div>
          </div>

          <div className="floating-chip chip-ai">
            <BrainCircuit size={15} />
            Applied AI
          </div>
        </motion.div>
      </section>

      <div className="section-rule mx-auto max-w-7xl px-6 lg:px-10">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </div>

      {/* ABOUT */}

      <section id="about" className="section-shell relative z-10">
        <div className="section-kicker">01 / ABOUT ME</div>

        <div className="about-modern-grid">
          <div className="about-main">
            <span className="about-label">
              A LITTLE INTRODUCTION
            </span>

            <h2 className="section-title">
              Turning ideas into
              <span> intelligent solutions.</span>
            </h2>

            <p>
              I'm Husban Nasir, a Software Engineering graduate
              from the University of Karachi, passionate about
              Artificial Intelligence and building practical
              software applications.
            </p>

            <p>
              My work revolves around Python, machine learning,
              AI-powered applications, APIs and data-driven
              solutions. I enjoy exploring how AI can solve
              real-world problems and make everyday processes
              smarter.
            </p>

            <p>
              Through academic projects, independent development
              and my Data Science & AI internship at UBL, I've
              gained hands-on exposure to software development,
              data analysis, machine learning concepts and
              application development.
            </p>

            <p>
              I'm continuously improving my engineering skills
              and looking forward to working with teams where I
              can contribute, learn and build meaningful
              technology.
            </p>

            <div className="about-focus">
              <span>MY CURRENT FOCUS</span>
              <div className="skill-tags">
                <span>AI Engineering</span>
                <span>Generative AI</span>
                <span>Python Development</span>
                <span>AI Applications</span>
              </div>
            </div>
          </div>

          <div className="about-side">
            {[
              {
                number: "01",
                icon: "⌘",
                title: "Engineering Mindset",
                description:
                  "Building software with structured thinking, practical implementation and problem-solving.",
              },
              {
                number: "02",
                icon: "✳",
                title: "AI & Innovation",
                description:
                  "Exploring machine learning, LLMs and AI-powered solutions that have real-world applications.",
              },
              {
                number: "03",
                icon: "↗",
                title: "Continuous Growth",
                description:
                  "Learning through hands-on projects, experimentation and collaboration.",
              },
            ].map((card) => (
              <motion.div
                key={card.number}
                className="about-glass-card"
                whileHover={{ y: -5 }}
              >
                <span className="about-card-number">
                  {card.number}
                </span>
                <div className="about-card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="about-stats">
          <div>
            <strong>2025</strong>
            <span>Graduation year</span>
          </div>
          <div>
            <strong>04+</strong>
            <span>Featured projects</span>
          </div>
          <div>
            <strong>AI + SWE</strong>
            <span>Primary interests</span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TERMINAL */}

      <section className="section-shell relative z-10">
        <div className="section-kicker">
          01.5 / INTERACTIVE EXPERIENCE
        </div>

        <div className="section-heading-grid">
          <h2 className="section-title">
            Explore my
            <span> terminal.</span>
          </h2>

          <p className="section-intro">
            Curious about my skills, projects or experience?
            Use the terminal below to explore my developer
            profile through simple commands.
          </p>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="terminal-title">
              <Terminal size={14} />
              husban@portfolio: ~
            </div>

            <span className="terminal-live">ONLINE</span>
          </div>

          <div className="terminal-body">
            <div className="terminal-welcome">
              <p>Welcome to Husban's interactive terminal.</p>
              <p>
                Type <span>help</span> to see available commands.
              </p>
            </div>

            {terminalHistory.map((entry, index) => (
              <div key={index} className="terminal-entry">
                <div className="terminal-command">
                  <span>guest@husban:~$</span>
                  {entry.command}
                </div>

                <div className="terminal-output">
                  {entry.output.map((line, lineIndex) => (
                    <p key={lineIndex}>{line || "\u00A0"}</p>
                  ))}
                </div>
              </div>
            ))}

            <div ref={terminalEndRef} />

            <form
              onSubmit={runTerminalCommand}
              className="terminal-input-row"
            >
              <span>guest@husban:~$</span>

              <input
                value={terminalInput}
                onChange={(event) =>
                  setTerminalInput(event.target.value)
                }
                placeholder="Type help..."
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
              />

              <button type="submit" aria-label="Run command">
                <ArrowUpRight size={17} />
              </button>
            </form>

            <div className="terminal-shortcuts">
              {["help", "about", "skills", "projects", "contact"].map(
                (command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => executeTerminalShortcut(command)}
                  >
                    {command}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section id="skills" className="section-shell relative z-10">
        <div className="section-kicker">02 / TOOLKIT</div>

        <div className="section-heading-grid">
          <h2 className="section-title">
            Skills &
            <span> toolkit.</span>
          </h2>

          <p className="section-intro">
            A practical toolkit across AI, backend development
            and data. These are technologies and concepts I've
            explored through projects, coursework and internship
            experience.
          </p>
        </div>

        <div className="skill-filters">
          {["All", "AI", "Development", "Data"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`skill-filter ${
                activeFilter === filter ? "selected" : ""
              }`}
            >
              {filter === "All" && <Layers size={15} />}
              {filter === "AI" && <BrainCircuit size={15} />}
              {filter === "Development" && <Code2 size={15} />}
              {filter === "Data" && <Database size={15} />}
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((group) => {
              const Icon = group.icon;

              return (
                <motion.div
                  key={group.title}
                  className="skill-card"
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="skill-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="skills-ecosystem" aria-label="Animated skills ecosystem">
          <div className="ecosystem-copy">
            <span className="ecosystem-kicker">TECH STACK / CONNECTION MAP</span>
            <h3>Skills that <span>work together.</span></h3>
            <p>My toolkit connects AI concepts, application development and data workflows to build practical software.</p>
          </div>
          <div className="ecosystem-visual">
            <div className="ecosystem-orbit orbit-one" />
            <div className="ecosystem-orbit orbit-two" />
            <motion.div className="ecosystem-core" animate={{ boxShadow: ["0 0 20px rgba(34,211,238,.12)", "0 0 42px rgba(34,211,238,.3)", "0 0 20px rgba(34,211,238,.12)"] }} transition={{ duration: 3, repeat: Infinity }}>
              <BrainCircuit size={27} />
              <span>AI ENGINEERING</span>
            </motion.div>
            {[
              { label: "Python", className: "eco-python", delay: 0 },
              { label: "FastAPI", className: "eco-fastapi", delay: 0.2 },
              { label: "LLMs / RAG", className: "eco-llm", delay: 0.4 },
              { label: "React", className: "eco-react", delay: 0.6 },
              { label: "SQL / Data", className: "eco-data", delay: 0.8 },
              { label: "Firebase", className: "eco-firebase", delay: 1 },
            ].map((node) => (
              <motion.span key={node.label} className={`ecosystem-node ${node.className}`} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} animate={{ y: [0, -5, 0] }} transition={{ opacity: { delay: node.delay }, scale: { delay: node.delay }, y: { duration: 3 + node.delay, repeat: Infinity, ease: "easeInOut" } }}>{node.label}</motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}

      <section id="projects" className="section-shell relative z-10">
        <div className="section-kicker">
          03 / SELECTED WORK
        </div>

        <div className="section-heading-grid">
          <h2 className="section-title">
            Projects built
            <br />
            <span>to solve.</span>
          </h2>

          <p className="section-intro">
            A selection of academic and personal work. Each
            project reflects a different part of my journey
            across AI, software and connected systems.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`project-row accent-${project.accent}`}
            >
              <div className="project-number">
                {project.number}
              </div>

              <div className="project-main">
                <span className="project-type">
                  {project.type}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="case-study-trigger"
                  onClick={() => setSelectedProject(project)}
                >
                  Explore case study
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
                aria-label={`View ${project.name} on GitHub`}
              >
                <GitHubIcon size={20} />
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="all-work-link">
          <a href={github} target="_blank" rel="noreferrer">
            View all repositories
            <ExternalLink size={15} />
          </a>
        </div>
      </section>

      {/* CASE STUDY MODAL */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="case-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="case-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="case-modal-header">
                <span>
                  {selectedProject.number} / PROJECT CASE STUDY
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                >
                  <X size={20} />
                </button>
              </div>

              <span className="project-type">
                {selectedProject.type}
              </span>

              <h2 id="case-modal-title">
                {selectedProject.name}
              </h2>

              <p className="case-description">
                {selectedProject.description}
              </p>

              <div className="case-study-block">
                <h3>01. The problem</h3>
                <p>{selectedProject.problem}</p>
              </div>

              <div className="case-study-block">
                <h3>02. The approach</h3>
                <p>{selectedProject.solution}</p>
              </div>

              <div className="case-study-block">
                <h3>03. Implementation</h3>
                <ul>
                  {selectedProject.implementation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="case-study-block">
                <h3>04. Key features & engineering details</h3>
                <ul>
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* <ArchitectureExplorer
                projectName={selectedProject.name}
              /> */}

              <div className="case-study-block">
                <h3>05. Project outcome</h3>
                <p>{selectedProject.outcome}</p>
              </div>

              <div className="project-stack case-modal-stack">
                {selectedProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="primary-button case-github-button"
              >
                View source code
                <GitHubIcon size={20} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPERIENCE */}

      <section
        id="experience"
        className="section-shell relative z-10"
      >
        <div className="section-kicker">04 / JOURNEY</div>

        <div className="section-heading-grid">
          <h2 className="section-title">
            Experience &
            <br />
            <span>education.</span>
          </h2>

          <p className="section-intro">
            The foundations behind my work: software engineering
            education, applied data and AI exposure, and hands-on
            project delivery.
          </p>
        </div>

        <div className="timeline">
          <motion.div className="timeline-item" initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}>
            <div className="timeline-date">INTERNSHIP</div>
            <div className="timeline-marker" />

            <div className="timeline-content">
              <span className="timeline-label">
                DATA SCIENCE & AI
              </span>

              <h3>UBL — Data Science & AI Intern</h3>

              <p>
                Worked with Python and SQL for data handling
                and analysis, supported data cleaning and
                exploratory analysis, and used Power BI to
                communicate insights. Exposure included
                sales/order analysis and introductory machine
                learning workflows.
              </p>

              <div className="timeline-tags">
                <span>Python</span>
                <span>SQL</span>
                <span>Pandas</span>
                <span>Power BI</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="timeline-item" initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}>
            <div className="timeline-date">2022 — 2025</div>
            <div className="timeline-marker" />

            <div className="timeline-content">
              <span className="timeline-label">EDUCATION</span>
              <h3>BS Software Engineering</h3>
              <p>University of Karachi — UBIT</p>

              <p className="muted-copy">
                Built a foundation in software development,
                programming, databases and engineering
                practices, complemented by applied academic
                projects.
              </p>
            </div>
          </motion.div>

          <motion.div className="timeline-item" initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}>
            <div className="timeline-date">
              PROJECT LEADERSHIP
            </div>
            <div className="timeline-marker" />

            <div className="timeline-content">
              <span className="timeline-label">
                UNIVERSITY PROJECTS
              </span>

              <h3>Project coordination & delivery</h3>

              <p>
                Collaborated with teammates on university
                projects, helping coordinate tasks, organize
                work and move deliverables from idea to
                implementation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATIONS */}

      <section
        id="certifications"
        className="section-shell relative z-10"
      >
        <div className="section-kicker">05 / CERTIFICATIONS</div>

        <div className="section-heading-grid">
          <h2 className="section-title">
            Learning &
            <span> recognition.</span>
          </h2>

          <p className="section-intro">
            Professional training and learning experiences
            that have contributed to my foundation in data
            science and AI.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((certification) => {
            const Icon = certification.icon;

            return (
              <motion.article
                key={certification.title}
                className="certification-card"
                whileHover={{ y: -4 }}
              >
                <div className="certification-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{certification.title}</h3>
                  <p>{certification.description}</p>
                  <div className="certification-meta">
                    {certification.organization} · {certification.period}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="contact-section relative z-10"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="section-kicker">
            06 / CONTACT
          </div>

          <div className="contact-panel">
            <div>
              <span className="contact-overline">
                <span className="status-dot" />
                OPEN TO OPPORTUNITIES
              </span>

              <h2>
                Have a problem
                <br />
                worth <span>solving?</span>
              </h2>

              <p>
                I'm interested in AI engineering, software
                development and opportunities to build useful
                technology with a thoughtful team.
              </p>

              <div className="contact-location">
                <MapPin size={15} />
                Karachi, Pakistan
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleFormSubmit}
            >
              {formState.succeeded ? (
                <div className="form-success" role="status">
                  <CheckCircle2 size={34} />
                  <h3>Message sent successfully!</h3>
                  <p>
                    Thank you for reaching out. I'll get back
                    to you as soon as possible.
                  </p>
                </div>
              ) : (
                <>
                  <label htmlFor="contact-name">
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={contactForm.name}
                    onChange={(event) =>
                      updateContactField("name", event.target.value)
                    }
                    placeholder="Enter your name"
                  />

                  <label htmlFor="contact-email">
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    value={contactForm.email}
                    onChange={(event) =>
                      updateContactField("email", event.target.value)
                    }
                    placeholder="you@example.com"
                  />

                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={formState.errors}
                  />

                  <label htmlFor="contact-subject">
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={150}
                    value={contactForm.subject}
                    onChange={(event) =>
                      updateContactField(
                        "subject",
                        event.target.value
                      )
                    }
                    placeholder="How can I help?"
                  />

                  <label htmlFor="contact-message">
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={3000}
                    value={contactForm.message}
                    onChange={(event) =>
                      updateContactField(
                        "message",
                        event.target.value
                      )
                    }
                    placeholder="Write your message..."
                  />

                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={formState.errors}
                  />

                  <ValidationError errors={formState.errors} />

                  <button
                    type="submit"
                    className="primary-button contact-submit"
                    disabled={formState.submitting}
                  >
                    {formState.submitting ? (
                      <>
                        Sending...
                        <span className="form-spinner" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="contact-form-note">
                    Your message will be submitted securely
                    through Formspree.
                  </p>
                </>
              )}
            </form>
          </div>

          <div className="contact-social-links">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <LinkedInIcon />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>

            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <GitHubIcon size={20} />
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a
              href={`mailto:${email}`}
              className="contact-social"
            >
              <Mail size={18} />
              {email}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="site-footer relative z-10" id="footer">
        <div className="footer-glow" aria-hidden="true" />

        <motion.div
          className="footer-inner mx-auto max-w-7xl px-6 lg:px-10"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <div className="footer-main">
            <div className="footer-identity">
              <a href="#home" className="footer-name-link" aria-label="Husban Nasir — back to home">
                <span className="footer-name" aria-label="Husban Nasir">
                  {"Husban Nasir".split("").map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      className={letter === " " ? "footer-name-space" : "footer-name-letter"}
                      initial={{ opacity: 0, y: 22, rotateX: -70 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      whileHover={{ y: -7, rotate: index % 2 === 0 ? -5 : 5 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.12 + index * 0.045,
                        duration: 0.48,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {letter === " " ? "\u00a0" : letter}
                    </motion.span>
                  ))}
                  <motion.span
                    className="footer-name-dot"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.78, type: "spring", stiffness: 260, damping: 12 }}
                  >
                    .
                  </motion.span>
                </span>
              </a>

              <p className="footer-tagline">
                Building useful intelligence into real products.
              </p>
              <span className="footer-role">
                <span className="footer-status-dot" />
                AI Engineer <span className="footer-role-divider">/</span> Software Engineering
              </span>
            </div>

            <div className="footer-right">
              <span className="footer-connect-label">HAVE A PROJECT IN MIND?</span>
              <a href={`mailto:${email}`} className="footer-contact-link">
                Let’s build something useful <ArrowUpRight size={17} />
              </a>
              <div className="footer-socials">
                <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <GitHubIcon size={17} /> GitHub
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <LinkedInIcon /> LinkedIn
                </a>
                <a href={`mailto:${email}`} aria-label="Send email">
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Husban Nasir. All rights reserved.</p>
            <p className="footer-built">
              Designed & built with <span aria-label="care">♥</span> and curiosity.
            </p>
            <a href="#home" className="footer-back-top">
              Back to top <ArrowDown size={14} className="footer-back-icon" />
            </a>
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
