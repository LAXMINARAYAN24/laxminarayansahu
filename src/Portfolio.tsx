import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  ArrowUpRight,
  Code2,
  Trophy,
  GraduationCap,
   Sun,
  Moon,
  Download,
  Loader2,
  CheckCircle2,
  Calendar,
  GripVertical,
  Menu,
  X,
  ArrowUp,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { Affiliations } from "@/components/Affiliations";
import { NeuralBackground } from "@/components/NeuralBackground";
// Logo images temporarily disabled — re-enable once assets are added to src/assets
import nitkLogo from "@/assets/logo-nitk.webp";

// Injected at build time by Vite (see vite.config.ts) — e.g. "7 Jul 2026"
declare const __BUILD_DATE__: string;

type Project = {
  name: string;
  period: string;
  blurb: string;
  details: string;
  stack: string[];
  tag: Exclude<Filter, "All">;
  links?: { label: string; href: string }[];
  accent: string; // gradient for placeholder
};

const projects: Project[] = [
  {
    name: "MCP Shared Workspace",
    period: "Nov – Dec 2026 · Open source · MIT license",
    blurb:
      "Pick up a coding task in a new AI chat or hand it off to a trusted teammate in the same hosted workspace.",
    details:
      "This FastMCP server offers 18 tools. Twelve manage shared UTF-8 files, check file hashes with SHA-256 before applying patches, and save checkpoints and handoff notes. Six optional tools run approved Python commands, tests and builds, start or stop console apps, and read logs in an offline Wasmtime/WASI guest with read-only project files.",
    stack: ["Python", "FastMCP", "Wasmtime", "WASI"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/mcp-shared-workspace" }],
    accent: "from-indigo-800 via-blue-700 to-teal-600",
  },
  {
    name: "LANShare",
    period: "Desktop app · Windows & Linux",
    blurb:
      "Share files and folders with multiple computers on the same network, even without internet access.",
    details:
      "LANShare finds senders on the network over UDP. On PCs, both users compare a six-digit code before the sender approves the transfer. TLS encrypts the connection, and SHA-256 checks let downloads resume from the last verified 4 MiB chunk. Phones on the same Wi-Fi can scan a QR code to exchange files in a browser.",
    stack: ["Python", "CustomTkinter", "TCP/UDP", "TLS"],
    tag: "Networking",
    accent: "from-teal-800 via-emerald-700 to-cyan-700",
  },
  {
    name: "Migration Risk Analytics",
    period: "Aug – Sep 2026",
    blurb:
      "Population migration analytics connecting Census data, machine learning, and an interactive React dashboard.",
    details:
      "IBM SkillsBuild capstone combining CPS microdata with ten years of Census tables. A pandas pipeline handles cleaning and demographic features; class-balanced logistic regression is evaluated with a temporal split, precision, recall, F1, and ROC-AUC. CSV and JSON exports power demographic and risk summaries in React.",
    stack: ["Python", "pandas", "scikit-learn", "React", "Matplotlib"],
    tag: "AI",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/LAXMINARAYAN24/IBM-SkillsBuild-Migration-Risk-Analytics",
      },
    ],
    accent: "from-blue-600 via-cyan-500 to-teal-500",
  },
  {
    name: "Omniac RAG",
    period: "2026",
    blurb:
      "A local AI assistant combining hybrid retrieval, claim verification, and citation-audited answers.",
    details:
      "A React interface and Node.js gateway connect to a Python retrieval and verification pipeline. BM25 and dense retrieval are combined with reciprocal rank fusion and neural reranking. Ollama powers generation, with claim checks, graph consensus, citation auditing, and abstention when evidence is insufficient.",
    stack: ["Python", "React", "Node.js", "Ollama", "BM25", "RAG"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/OmaniacRAG" }],
    accent: "from-violet-600 via-indigo-500 to-blue-500",
  },
  {
    name: "Medical Image Denoising",
    period: "2026",
    blurb: "A PyTorch pipeline pairing a U-Net-style denoising autoencoder with a CNN classifier.",
    details:
      "A two-stage research pipeline for image denoising and Normal / Abnormal classification, including synthetic medical-like data for testing. Provides training, inference, and image-quality evaluation with PSNR, SSIM, MSE, and MAE. This is an experimental project, without clinical validation claims.",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy", "Matplotlib"],
    tag: "Vision",
    links: [
      { label: "GitHub", href: "https://github.com/LAXMINARAYAN24/MedicalImageDenoisingPipeline" },
    ],
    accent: "from-teal-600 via-emerald-500 to-cyan-500",
  },
  {
    name: "AI Job Tracker",
    period: "Jan – Apr 2025",
    blurb:
      "AI-driven career portal with Gemini-powered CV optimization, role recommendations, and end-to-end application tracking.",
    details:
      "An end-to-end job hunt cockpit. Uploads parse résumés with Gemini, score them against job descriptions, suggest rewrites, and recommend matching roles. A Kanban board tracks every application from saved to offer with reminders and notes.",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Gemini API"],
    tag: "Full-Stack",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/JobTrack-AI" }],
    accent: "from-violet-500 via-purple-500 to-indigo-500",
  },
  {
    name: "Music Style Classification",
    period: "Jul – Nov 2024",
    blurb:
      "Audio genre classifier built on spectrogram features and deep learning, trained end-to-end on the GTZAN dataset.",
    details:
      "Extracts MFCC and mel-spectrogram features from raw audio, trains a CNN to recognize musical genres, and compares it against classical ML baselines (SVM, Random Forest). Includes a clean training pipeline, confusion-matrix evaluation, and inference on user-supplied clips.",
    stack: ["Python", "TensorFlow", "Keras", "Librosa", "scikit-learn", "NumPy"],
    tag: "AI",
    links: [
      { label: "GitHub", href: "https://github.com/LAXMINARAYAN24/MUSIC-STYLE-CLASSIFICATiION" },
    ],
    accent: "from-fuchsia-500 via-pink-500 to-rose-500",
  },
  {
    name: "VOICEVIZ",
    period: "Feb – Mar 2026",
    blurb:
      "AI SQL workspace with voice-to-query input, schema exploration, secure multi-user auth, and interactive chatbot visualizations.",
    details:
      "VOICEVIZ turns natural speech into SQL. It listens to a question, infers the user's intent against the live database schema, generates a safe query, and renders the result as a chart or table. Multi-user auth and per-workspace RLS keep data isolated; an in-chat assistant explains queries and suggests follow-ups.",
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Supabase", "Web Speech API"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/VoiceViz" }],
    accent: "from-cyan-500 via-sky-500 to-fuchsia-500",
  },
  {
    name: "ABMHE Image Enhancement",
    period: "Jan – May 2026",
    blurb:
      "Adaptive Block-based Multi-Histogram Equalization using overlapping sub-blocks and Hanning windows for smooth, artifact-free contrast.",
    details:
      "ABMHE splits the image into overlapping blocks, computes a local histogram per block, equalizes adaptively, and blends back using Hanning windows to eliminate block boundaries. Includes comparisons with classic histogram equalization methods.",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy"],
    tag: "Vision",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/ABMHE" }],
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    name: "Steg-Drop",
    period: "Mar – Apr 2026",
    blurb:
      "In-memory steganography tool hiding data in textured regions via Canny edges, secured with AES-256-GCM and PBKDF2.",
    details:
      "Steg-Drop never touches disk. Files are encrypted with AES-256-GCM (PBKDF2 key derivation), then embedded into high-texture regions of a cover image — picked via Canny edge density — with payload capacity checks and authentication-tag verification.",
    stack: ["Python", "FastAPI", "OpenCV", "pycryptodome"],
    tag: "Security",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/Steg-Drop" }],
    accent: "from-rose-500 via-orange-500 to-amber-500",
  },
];

const skills = {
  Languages: ["Python", "SQL", "TypeScript", "JavaScript", "C++", "HTML", "CSS"],
  "AI & Retrieval": [
    "RAG",
    "Ollama",
    "Hybrid Retrieval",
    "BM25",
    "Neural Reranking",
    "Claim Verification",
  ],
  "Data & Machine Learning": [
    "pandas",
    "NumPy",
    "scikit-learn",
    "PyTorch",
    "TensorFlow",
    "Matplotlib",
    "Seaborn",
  ],
  "Web & APIs": ["React", "Node.js", "Express.js", "FastAPI", "Tailwind CSS", "REST APIs"],
  "Databases & Tools": ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Git", "GitHub", "Linux"],
  "Computer Vision & Foundations": [
    "OpenCV",
    "Image Processing",
    "CNNs",
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
  ],
};

const filters = ["All", "AI", "Full-Stack", "Vision", "Security", "Networking"] as const;
type Filter = (typeof filters)[number];

type TimelineEntry = {
  year: string;
  kind: "education" | "project" | "achievement" | "experience";
  title: string;
  subtitle: string;
  logo?: string;
};

const timeline: TimelineEntry[] = [
  {
    year: "2023",
    kind: "achievement",
    title: "JEE Main 2023",
    subtitle: "All India Rank 5427 among 1.2M+ candidates",
  },
  {
    year: "2023",
    kind: "education",
    title: "Joined NIT Karnataka",
    subtitle: "B.Tech, Information Technology — Aug 2023",
    logo: nitkLogo,
  },
  {
    year: "2024",
    kind: "project",
    title: "Music Style Classification",
    subtitle: "CNN-based audio genre classifier — Jul – Nov 2024",
  },
  {
    year: "2025",
    kind: "project",
    title: "AI Job Tracker",
    subtitle: "Gemini-powered CV optimization & application tracker — Jan – Apr 2025",
  },
  {
    year: "2026",
    kind: "project",
    title: "VOICEVIZ",
    subtitle: "Voice-to-SQL workspace with visualizations — Feb – Mar 2026",
  },
  {
    year: "2026",
    kind: "project",
    title: "ABMHE Image Enhancement",
    subtitle: "Adaptive multi-histogram equalization — Jan – May 2026",
  },
  {
    year: "2026",
    kind: "project",
    title: "Steg-Drop",
    subtitle: "In-memory AES-256-GCM steganography — Mar – Apr 2026",
  },
  {
    year: "2026",
    kind: "experience",
    title: "Scaler — AI Training (Freelance)",
    subtitle: "AI evaluation, annotation, and dataset generation · Nov 2025 – Jan 2026",
  },
  {
    year: "2026",
    kind: "experience",
    title: "SPRiT Lab, IIT Jodhpur — Research Intern",
    subtitle: "AI engineering, hybrid retrieval, and evidence verification · May – Aug 2026",
  },
  {
    year: "2026",
    kind: "project",
    title: "Migration Risk Analytics",
    subtitle: "IBM SkillsBuild capstone · Aug – Sep 2026",
  },
  {
    year: "2027",
    kind: "education",
    title: "Graduating",
    subtitle: "B.Tech IT — NIT Karnataka",
    logo: nitkLogo,
  },
];

const navLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "timeline", label: "Journey" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Which section is currently in the middle band of the viewport (for the nav underline). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  const key = ids.join("|");
  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}

/** Counts up to `to` the first time it scrolls into view. Static under reduced motion. */
function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setV(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {v}
    </span>
  );
}

const marqueeTech = [
  "Python", "PyTorch", "RAG", "Ollama", "BM25", "React", "TypeScript", "FastAPI",
  "Supabase", "PostgreSQL", "OpenCV", "scikit-learn", "Node.js", "TensorFlow",
];

function TechMarquee() {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {marqueeTech.map((t) => (
        <li
          key={t}
          className="rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs text-muted-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="hero-in mt-12" style={{ "--i": 7 } as React.CSSProperties}>
      <p className="eyebrow mb-4">Tools I reach for</p>
      <div className="marquee">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

function useGlobalTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setTheme(next);
  };
  return { theme, toggle };
}

function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

// per-section theme removed; only the global theme toggle is used now

export default function Portfolio() {
  const { theme, toggle } = useGlobalTheme();
  const progress = useScrollProgress();
  const [filter, setFilter] = useState<Filter>("All");
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(["top", ...navLinks.map((l) => l.id)]);
  const scrolled = progress > 0.3;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useReveal([filter]);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tag === filter)),
    [filter],
  );

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = mainRef.current;
    if (!el) return;
    el.style.setProperty("--mx", `${e.clientX}px`);
    el.style.setProperty("--my", `${e.clientY}px`);
  };

  return (
    <main
      ref={mainRef}
      onMouseMove={onMouseMove}
      className="relative min-h-screen bg-background text-foreground antialiased"
    >
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <NeuralBackground />
      {/* Global cursor glow — spans all sections so no partition line appears */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 30%), color-mix(in oklab, var(--primary) 20%, transparent), transparent 65%)",
        }}
      />
      <div className="relative z-10">
        <div
          className="fixed left-0 top-0 z-50 h-0.5 origin-left"
          style={{ width: `${progress}%`, background: "var(--gradient-primary)" }}
        />

        {/* Nav */}
        <header
          className={`sticky top-0 z-20 border-b backdrop-blur-xl bg-background/70 transition-colors duration-300 ${
            scrolled || menuOpen ? "border-border/60" : "border-transparent"
          }`}
        >
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a
              href="#top"
              className="flex items-baseline gap-2 text-sm font-semibold tracking-tight"
            >
              LS
              <span className="hidden font-normal text-xs text-muted-foreground sm:inline">
                · Updated {__BUILD_DATE__}
              </span>
            </a>
            <ul className="hidden gap-8 text-sm text-muted-foreground md:flex">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`nav-link transition-colors ${
                      active === l.id ? "text-foreground" : "hover:text-foreground"
                    }`}
                  >
                    {l.label}
                    <span className="nav-underline" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a
                href="/resume.pdf"
                download="Laxminarayan-Sahu-Resume.pdf"
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-xs font-medium hover:border-primary/60 transition-colors"
              >
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
              <button
                onClick={toggle}
                aria-label="Toggle global theme"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/60 hover:border-primary/60 transition-colors"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/60 transition-colors hover:border-primary/60 md:hidden"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
          {menuOpen && (
            <div
              id="mobile-menu"
              className="animate-in fade-in slide-in-from-top-2 duration-200 md:hidden"
            >
              <ul className="mx-auto max-w-6xl space-y-1 px-6 pb-5 pt-1">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-base transition-colors ${
                        active === l.id
                          ? "bg-card text-foreground"
                          : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                      }`}
                    >
                      {l.label}
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </a>
                  </li>
                ))}
                <li className="flex gap-2 pt-3">
                  <a
                    href="/resume.pdf"
                    download="Laxminarayan-Sahu-Resume.pdf"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <Download className="h-4 w-4" /> Résumé
                  </a>
                  <a
                    href="https://github.com/LAXMINARAYAN24"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2.5 text-sm font-medium"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </li>
              </ul>
            </div>
          )}
        </header>

        {/* Hero */}
        <section id="top" className="relative overflow-hidden transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 pt-24 pb-32 md:pt-32 relative">
            <div
              className="hero-in inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Available for internships & collaborations
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5 md:gap-7">
              <div className="hero-in" style={{ "--i": 1 } as React.CSSProperties}>
                <ProfileAvatar size="inline" />
              </div>
              <h1
                className="hero-in text-[clamp(2.3rem,11vw,3.5rem)] font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                Laxminarayan{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-primary)" }}
                >
                  Sahu
                </span>
              </h1>
            </div>
            <p
              className="hero-in mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              B.Tech Information Technology student at{" "}
              <span className="text-foreground">NIT Karnataka</span>, building thoughtful software
              across retrieval-augmented AI, data analytics, and full-stack development.
            </p>
            <div
              className="hero-in mt-10 flex flex-wrap items-center gap-3"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
              >
                View selected work <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/resume.pdf"
                download="Laxminarayan-Sahu-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium hover:border-primary/50 transition-colors"
              >
                <Download className="h-4 w-4" /> Download résumé
              </a>
              <a
                href="https://github.com/LAXMINARAYAN24"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium hover:border-primary/50 transition-colors"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>

            <div className="stagger mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { k: projects.length, v: "Selected projects", count: true },
                { k: 5427, v: "JEE Main AIR", count: true },
                { k: 3, v: "Focus: AI, web & vision", count: true },
                { k: 2027, v: "Graduating", count: false },
              ].map((s) => (
                <div key={s.v} className="reveal rounded-2xl border border-border bg-card/60 p-5">
                  <div
                    className="text-2xl font-semibold tracking-tight"
                    style={{
                      backgroundImage: "var(--gradient-primary)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {s.count ? <CountUp to={s.k} /> : s.k}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
            <TechMarquee />
          </div>
        </section>

        {/* Work */}
        <section id="work" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="reveal mb-10 flex items-end justify-between">
              <div>
                <p className="eyebrow">Selected Work</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  Things I&apos;ve been building.
                </h2>
              </div>
              <Code2 className="hidden h-8 w-8 text-muted-foreground md:block" />
            </div>

            <div className="reveal mb-8 flex flex-wrap gap-2">
              {filters.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "border-transparent text-primary-foreground"
                        : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/50"
                    }`}
                    style={
                      active
                        ? { background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }
                        : undefined
                    }
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <div className="stagger grid gap-5 md:grid-cols-2">
              {filtered.map((p) => (
                <ProjectCard key={p.name} p={p} onOpen={() => setOpenProject(p)} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="reveal mb-10">
              <p className="eyebrow">
                Experience & Training
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Research meets implementation.
              </h2>
            </div>
            <div className="stagger grid gap-5 md:grid-cols-3">
              <InfoCard
                icon={<Code2 className="h-5 w-5 text-primary" />}
                title="Research internship"
              >
                <p className="font-medium">SPRiT Lab, IIT Jodhpur</p>
                <p className="text-sm text-primary">Summer Research Intern — AI Engineering</p>
                <p className="text-xs text-muted-foreground">May – Aug 2026</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  Built Omniac RAG with hybrid retrieval, neural reranking, claim verification, and
                  Ollama generation. Added citation auditing and abstention logic for
                  evidence-grounded responses.
                </p>
              </InfoCard>
              <InfoCard icon={<Code2 className="h-5 w-5 text-primary" />} title="Freelance">
                <p className="font-medium">Scaler</p>
                <p className="text-sm text-primary">AI Training</p>
                <p className="text-xs text-muted-foreground">Nov 2025 – Jan 2026</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  Worked on AI model evaluation, data annotation, and structured dataset generation
                  to improve model reliability.
                </p>
              </InfoCard>
              <InfoCard
                icon={<GraduationCap className="h-5 w-5 text-primary" />}
                title="Certifications & training"
              >
                <p className="font-medium">IBM SkillsBuild</p>
                <p className="text-sm text-primary">Artificial Intelligence & Data Analytics</p>
                <p className="text-xs text-muted-foreground">2026</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  Training in generative AI, LLMs, agentic AI, and data fundamentals. Applied
                  analytics through the Migration Risk Analytics capstone.
                </p>
              </InfoCard>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="reveal">
              <p className="eyebrow">Toolkit</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Technologies I work with.
              </h2>
            </div>
            <div className="stagger mt-12 grid gap-5 md:grid-cols-3">
              {Object.entries(skills).map(([group, items]) => (
                <div
                  key={group}
                  className="reveal rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <p className="text-sm font-medium text-primary">{group}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-transform hover:scale-105"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section id="timeline" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="reveal mb-12">
              <p className="eyebrow">Journey</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                A timeline of milestones.
              </h2>
            </div>
            <Timeline entries={timeline} />
          </div>
        </section>

        {/* Affiliations */}
        <section id="affiliations" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="reveal mb-10">
              <p className="eyebrow">Affiliations</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Where I&apos;ve studied & built.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                The institutions and labs that have shaped my journey so far.
              </p>
            </div>
            <Affiliations />
          </div>
        </section>

        {/* About */}
        <section id="about" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative">
            <div className="grid gap-12 md:grid-cols-2">
              <div className="reveal">
                <p className="eyebrow">About</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  From data and evidence to useful software.
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  I&apos;m a B.Tech Information Technology student at NIT Karnataka, graduating in
                  2027. I build AI applications, data pipelines, and web interfaces that make
                  complex information easier to explore.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  During my summer research internship at SPRiT Lab, IIT Jodhpur, I worked on
                  retrieval-augmented generation, evidence verification, and citation auditing. My
                  projects span migration analytics, voice-to-SQL tools, and computer vision.
                </p>
              </div>
              <div className="grid gap-4">
                <InfoCard
                  icon={<GraduationCap className="h-5 w-5 text-primary" />}
                  title="Education"
                >
                  <p className="font-medium">
                    National Institute of Technology Karnataka, Surathkal
                  </p>
                  <p className="text-sm text-muted-foreground">
                    B.Tech, Information Technology · Aug 2023 – 2027
                  </p>
                </InfoCard>
                <InfoCard icon={<Trophy className="h-5 w-5 text-primary" />} title="Achievements">
                  <p className="text-sm">
                    All India Rank <span className="font-semibold">5427 (General)</span> in JEE Main
                    2023 — among 1.2M+ candidates.
                  </p>
                </InfoCard>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="mx-auto max-w-6xl px-6 py-12">
          <div className="reveal flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border bg-card p-8">
            <div>
              <p className="eyebrow">Resume</p>
              <h2 className="mt-3 text-2xl font-semibold">The experience behind the projects.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Education, AI engineering experience, selected projects, and certifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-5 py-3 text-sm hover:border-primary"
              >
                View resume <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
              <a
                href="/resume.pdf"
                download="Laxminarayan-Sahu-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-32 relative">
            <div
              className="reveal relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{ background: "var(--gradient-glow)" }}
              />
              <div className="relative grid gap-10 md:grid-cols-2">
                <div>
                  <p className="eyebrow">Contact</p>
                  <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
                    Let&apos;s build
                    <br />
                    something good.
                  </h2>
                  <div className="mt-8 flex flex-col gap-3">
                    <ContactLink
                      href="mailto:sahulucky2411@gmail.com"
                      icon={<Mail className="h-4 w-4" />}
                      label="sahulucky2411@gmail.com"
                    />
                    <ContactLink
                      href="tel:+919826557187"
                      icon={<Phone className="h-4 w-4" />}
                      label="+91 98265 57187"
                    />
                    <ContactLink
                      href="https://github.com/LAXMINARAYAN24"
                      icon={<Github className="h-4 w-4" />}
                      label="GitHub"
                    />
                    <ContactLink
                      href="https://linkedin.com/in/laxminarayan-sahu-49294227b"
                      icon={<Linkedin className="h-4 w-4" />}
                      label="LinkedIn"
                    />
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-border/60 py-8">
          <div className="mx-auto flex max-w-6xl items-center justify-center px-6 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Laxminarayan Sahu — Crafted with care</span>
          </div>
        </footer>

        <button
          type="button"
          aria-label="Back to top"
          data-show={progress > 6}
          onClick={() =>
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
          }
          className="to-top fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-lg backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      </div>
    </main>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 6}deg`);
    el.style.setProperty("--rx", `${-y * 6}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    el.classList.add("is-tilting");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.classList.remove("is-tilting");
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onOpen}
      className="reveal tilt-card group relative overflow-hidden rounded-2xl border border-border bg-card p-7 text-left transition-colors hover:border-primary/40 cursor-pointer"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(300px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
            <span className="rounded-full border border-border bg-background/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
              {p.tag}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{p.period}</p>
        </div>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      <p className="relative mt-5 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
      <div className="relative mt-6 flex flex-wrap gap-2">
        {p.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground"
          >
            {s}
          </span>
        ))}
        {p.stack.length > 4 && (
          <span className="rounded-full px-2.5 py-1 text-[11px] text-primary">
            +{p.stack.length - 4} more
          </span>
        )}
      </div>
      <div className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary/80 transition-colors group-hover:text-primary">
        View details
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-3xl translate-x-[-50%] translate-y-[-50%] gap-0 border border-border bg-card p-0 shadow-lg rounded-2xl overflow-hidden max-h-[90vh] sm:rounded-2xl">
        {project && (
          <div className="flex flex-col max-h-[90vh]">
            {/* Hero screenshot placeholder */}
            <div className={`relative h-56 shrink-0 w-full bg-gradient-to-br ${project.accent}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.25),transparent_40%)]" />
              <div className="absolute inset-0 flex items-end justify-between p-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                    {project.tag}
                  </div>
                  <DialogTitle className="mt-1 text-3xl font-semibold tracking-tight text-white drop-shadow-sm">
                    {project.name}
                  </DialogTitle>
                  <div className="text-xs text-white/80">{project.period}</div>
                </div>
              </div>
            </div>

            <div className="overflow-y-auto p-7">
              <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                {project.details}
              </DialogDescription>

              <div className="mt-6">
                <p className="eyebrow">Tech Stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {project.links && project.links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary-foreground"
                      style={{
                        background: "var(--gradient-primary)",
                        boxShadow: "var(--shadow-glow)",
                      }}
                    >
                      <ExternalLink className="h-4 w-4" /> {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

const TIMELINE_ORDER_KEY = "timeline-order-v1";

function entryId(e: TimelineEntry) {
  return `${e.year}::${e.title}`;
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  // Apply saved ordering from localStorage, if any.
  const [ordered, setOrdered] = useState<TimelineEntry[]>(entries);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TIMELINE_ORDER_KEY);
      if (!saved) return;
      const savedIds: string[] = JSON.parse(saved);
      const byId = new Map(entries.map((e) => [entryId(e), e]));
      const next: TimelineEntry[] = [];
      for (const id of savedIds) {
        const found = byId.get(id);
        if (found) {
          next.push(found);
          byId.delete(id);
        }
      }
      // append any new entries not present in saved order
      for (const e of byId.values()) next.push(e);
      setOrdered(next);
    } catch {
      /* ignore */
    }
  }, [entries]);

  const persist = (next: TimelineEntry[]) => {
    setOrdered(next);
    try {
      localStorage.setItem(TIMELINE_ORDER_KEY, JSON.stringify(next.map(entryId)));
    } catch {
      /* ignore */
    }
  };

  const years = Array.from(new Set(ordered.map((e) => e.year)));
  const [selected, setSelected] = useState<string>("All");
  const visible = selected === "All" ? ordered : ordered.filter((e) => e.year === selected);
  const canReorder = selected === "All";

  const wrapRef = useRef<HTMLDivElement>(null);

  // The line fills as the section scrolls through the viewport (--tl: 0 to 1).
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--tl", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.65 - r.top) / r.height;
      el.style.setProperty("--tl", String(Math.max(0, Math.min(1, p))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Entries re-mount when the year filter changes, so observe them again.
  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    root.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selected, ordered]);

  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const onDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) {
      setDragId(null);
      setOverId(null);
      return;
    }
    const next = [...ordered];
    const from = next.findIndex((e) => entryId(e) === dragId);
    const to = next.findIndex((e) => entryId(e) === targetId);
    if (from === -1 || to === -1) return;
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    persist(next);
    setDragId(null);
    setOverId(null);
  };

  const kindColor: Record<TimelineEntry["kind"], string> = {
    education: "from-cyan-500 to-sky-500",
    project: "from-fuchsia-500 to-violet-500",
    achievement: "from-amber-500 to-orange-500",
    experience: "from-emerald-500 to-teal-500",
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {(["All", ...years] as const).map((y) => {
          const active = selected === y;
          return (
            <button
              key={y}
              onClick={() => setSelected(y)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                active
                  ? "border-transparent text-primary-foreground"
                  : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
              style={
                active
                  ? { background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }
                  : undefined
              }
            >
              {y}
            </button>
          );
        })}
        {canReorder && (
          <span className="ml-auto text-[11px] text-muted-foreground hidden sm:inline">
            Drag <GripVertical className="inline h-3 w-3 -mt-0.5" /> to reorder
          </span>
        )}
      </div>

      <div ref={wrapRef} className="relative">
        <div className="timeline-line absolute left-4 top-0 bottom-0 w-px md:left-1/2" />
        <div
          aria-hidden
          className="timeline-fill absolute bottom-0 left-4 top-0 -ml-px w-[3px] rounded-full md:left-1/2"
        />
        <ul className="space-y-8">
          {visible.map((e, idx) => {
            const left = idx % 2 === 0;
            const id = entryId(e);
            const isOver = overId === id && dragId !== id;
            return (
              <li
                key={id}
                className={`reveal ${left ? "reveal-side-l" : "reveal-side-r"} relative transition-opacity ${
                  dragId === id ? "opacity-40" : ""
                }`}
                onDragOver={(ev) => {
                  if (!canReorder || !dragId) return;
                  ev.preventDefault();
                  if (overId !== id) setOverId(id);
                }}
                onDragLeave={() => {
                  if (overId === id) setOverId(null);
                }}
                onDrop={(ev) => {
                  if (!canReorder) return;
                  ev.preventDefault();
                  onDrop(id);
                }}
              >
                <div
                  className={`md:flex ${left ? "md:flex-row" : "md:flex-row-reverse"} items-start gap-6`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="relative md:w-1/2">
                    <div
                      className={`absolute left-4 md:left-auto ${left ? "md:-left-3" : "md:-right-3"} top-3 h-6 w-6 rounded-full border-2 border-background bg-gradient-to-br ${kindColor[e.kind]} shadow-lg`}
                    />
                    <div
                      className={`ml-12 md:ml-0 rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 ${
                        isOver
                          ? "border-primary ring-2 ring-primary/40"
                          : "border-border hover:border-primary/40"
                      }`}
                      style={{ boxShadow: "var(--shadow-card)" }}
                    >
                      <div className="flex items-start gap-3">
                        {canReorder && (
                          <button
                            type="button"
                            draggable
                            onDragStart={(ev) => {
                              setDragId(id);
                              ev.dataTransfer.effectAllowed = "move";
                            }}
                            onDragEnd={() => {
                              setDragId(null);
                              setOverId(null);
                            }}
                            aria-label="Drag to reorder"
                            title="Drag to reorder"
                            className="mt-1 -ml-1 inline-flex h-6 w-6 shrink-0 cursor-grab items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted active:cursor-grabbing"
                          >
                            <GripVertical className="h-4 w-4" />
                          </button>
                        )}
                        {e.logo && (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/60 p-1">
                            <img
                              src={e.logo}
                              alt=""
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{e.year}</span>
                            <span className="rounded-full border border-border bg-background/60 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                              {e.kind}
                            </span>
                          </div>
                          <p className="mt-2 font-semibold tracking-tight">{e.title}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{e.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long"),
});

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof typeof form;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const { error } = await supabase.from("contact_messages").insert(parsed.data);
      if (error) throw error;
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setServerError("Couldn't save your message. Please try again or email me directly.");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-background/40 p-6 backdrop-blur"
      noValidate
    >
      <p className="eyebrow">Send a message</p>
      <div className="mt-4 space-y-3">
        <div>
          <Input
            placeholder="Your name"
            value={form.name}
            maxLength={100}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={!!errors.name}
            className="bg-background/60"
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <Input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            maxLength={255}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={!!errors.email}
            className="bg-background/60"
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
        <div>
          <Textarea
            placeholder="What would you like to build together?"
            value={form.message}
            maxLength={2000}
            rows={5}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-invalid={!!errors.message}
            className="bg-background/60 resize-none"
          />
          {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
        </div>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-4 flex animate-in fade-in zoom-in-95 slide-in-from-bottom-1 items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-foreground duration-300"
        >
          <CheckCircle2 className="h-4 w-4 text-primary" />
          Thanks! Your message has been received.
        </div>
      )}
      {serverError && (
        <div className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
      >
        {status === "submitting" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="reveal rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
        {icon}
        <span>{title}</span>
      </div>
      <div className="mt-3 space-y-1">{children}</div>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2.5 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
    >
      {icon} {label}
    </a>
  );
}

