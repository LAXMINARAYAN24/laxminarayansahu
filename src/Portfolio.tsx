import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowDown,
  Pause,
  Play,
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

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { Affiliations } from "@/components/Affiliations";
import { AuroraKnot } from "@/components/AuroraKnot";
import { ProjectLab } from "@/components/ProjectLab";
import { TechLabel } from "@/components/TechLabel";
import { Credentials } from "@/components/Credentials";
import { projects, type Filter } from "@/projects";
import nitkLogo from "@/assets/logo-nitk.webp";
import iitjLogo from "@/assets/logo-iitj.png";
import spritLogo from "@/assets/sprit-lab.svg";

// Injected at build time by Vite (see vite.config.ts) — e.g. "7 Jul 2026"
declare const __BUILD_DATE__: string;

const skills = {
  Languages: ["Python", "SQL", "TypeScript", "JavaScript", "C++", "HTML", "CSS"],
  "AI & Retrieval": [
    "RAG",
    "Ollama",
    "LangChain",
    "OpenAI",
    "Hybrid Retrieval",
    "BM25",
    "Neural Reranking",
    "NLI Verification",
    "Prompt Engineering",
    "Hugging Face",
    "NLP",
  ],
  "Data & Machine Learning": [
    "pandas",
    "NumPy",
    "scikit-learn",
    "PyTorch",
    "TensorFlow",
    "Matplotlib",
    "Seaborn",
    "Feature Engineering",
    "Model Evaluation",
  ],
  "Web & APIs": [
    "React",
    "Node.js",
    "Express.js",
    "FastAPI",
    "Tailwind CSS",
    "REST APIs",
    "Authentication",
  ],
  "Databases & Tools": [
    "FastMCP",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Supabase",
    "Git",
    "GitHub",
    "Linux",
    "PowerShell",
    "Tailscale",
    "AWS",
  ],
  "Computer Vision & Foundations": [
    "OpenCV",
    "Image Processing",
    "CNNs",
    "Classification",
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
  ],
  "Professional Skills": ["Problem-Solving", "Analytical Skills", "Communication"],
};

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
    title: "VoiceViz",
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
    title: "SPriT Lab, IIT Jodhpur — Research Intern",
    subtitle: "Studied how unreliable sources affect retrieval-augmented generation · Summer 2026",
    logo: iitjLogo,
  },
  {
    year: "2026",
    kind: "achievement",
    title: "HackerRank Orchestrate",
    subtitle: "Built and deployed an AI agent · Ranked 315 out of 1,983 · Aug 2026",
  },
  {
    year: "2026",
    kind: "project",
    title: "Migration Risk Analytics",
    subtitle: "IBM SkillsBuild capstone · Aug – Sep 2026",
  },
  {
    year: "2026",
    kind: "project",
    title: "MCP Shared Workspace",
    subtitle:
      "Released an open-source MCP server for sharing files and handing off work between chats · Nov – Dec 2026",
  },
  {
    year: "2027",
    kind: "education",
    title: "Expected graduation",
    subtitle: "B.Tech in Information Technology · NIT Karnataka · May 2027",
    logo: nitkLogo,
  },
];

const navLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "timeline", label: "Journey" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useNavigation() {
  const [active, setActive] = useState("");
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).reverse();
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.min(220, Math.max(120, window.innerHeight * 0.3));
      const current = sections.find((el) => el && el.getBoundingClientRect().top <= threshold);
      setActive(bottom ? "contact" : (current?.id ?? ""));
      setShowTop(window.scrollY > window.innerHeight * 0.65);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return { active, showTop };
}

const featuredTools = [
  "Python",
  "PyTorch",
  "TypeScript",
  "Ollama",
  "React",
  "FastAPI",
  "Supabase",
  "PostgreSQL",
  "OpenCV",
  "scikit-learn",
  "Node.js",
  "TensorFlow",
  "FastMCP",
  "GitHub",
];

function TechBanner() {
  return (
    <div className="tool-banner glass" role="region" aria-label="Featured technologies">
      <div className="tool-window" aria-label="Featured tool logos">
        <div className="tool-belt">
          {[0, 1].map((copy) => (
            <ul className="tool-track" key={copy} aria-hidden={copy === 1 || undefined}>
              {featuredTools.map((name) => (
                <li key={name}>
                  <TechLabel name={name} />
                </li>
              ))}
            </ul>
          ))}
        </div>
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
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Theme still applies when storage is unavailable. */
    }
    setTheme(next);
  };
  return { theme, toggle };
}

function useReveal() {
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
  }, []);
}

export default function Portfolio() {
  const { theme, toggle } = useGlobalTheme();
  const { active, showTop } = useNavigation();
  const [filter, setFilter] = useState<Filter>("All");
  const [project, setProject] = useState(projects[0]);
  const [paused, setPaused] = useState(prefersReducedMotion);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <main className={paused ? "portfolio paused" : "portfolio"}>
      <a href="#work" className="skip">
        Skip to work
      </a>
      <div className="sky" aria-hidden="true" />
      <header className="site-bar glass">
        <a
          className="monogram"
          href="#top"
          aria-label="Laxminarayan Sahu home"
          onClick={() => setMenuOpen(false)}
        >
          ls<span>.</span>
        </a>
        <nav id="navigation" aria-label="Main navigation" data-open={menuOpen}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              aria-current={active === link.id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="bar-tools">
          <a className="resume-link" href="/resume.pdf" target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={15} />
          </a>
          <button
            className="icon-button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="relative">
        <section id="top" className="landing">
          <div className="intro">
            <div className="intro-text">
              <div className="availability hero-in">
                <i />
                Open to internships &amp; collaborations
              </div>
              <h1 className="hero-in">
                Laxminarayan <em>Sahu</em>
              </h1>
              <p className="hero-in">
                I build software that checks AI answers, turns questions into SQL and shares files
                across devices. <span>B.Tech IT · NIT Karnataka · Class of 2027</span>
              </p>
              <div className="hero-actions hero-in">
                <a href="#work" className="bright-button">
                  Explore work <ArrowDown size={17} />
                </a>
                <a href="#about">
                  About me <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://github.com/LAXMINARAYAN24"
                  rel="noreferrer"
                  target="_blank"
                  className="icon-button"
                  aria-label="GitHub profile"
                >
                  <Github size={19} />
                </a>
              </div>
            </div>
            <div className="sculpture">
              <AuroraKnot paused={paused} />
              <button
                className="icon-button motion-switch"
                aria-label={paused ? "Play animations" : "Pause animations"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </div>
          </div>
          <div className="featured hero-in">
            <div className="section-caption">
              <h2>Selected work</h2>
              <a href="#work" onClick={() => setFilter("All")}>
                All {projects.length} projects <ArrowDown size={14} />
              </a>
            </div>
            <div className="feature-pair">
              {projects.slice(0, 2).map((p, i) => (
                <a
                  key={p.name}
                  href="#work"
                  className="featured-link glass"
                  onClick={() => {
                    setFilter("All");
                    setProject(p);
                  }}
                >
                  <span aria-hidden="true" className={i === 0 ? "emblem plates" : "emblem beacon"}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    <strong>{p.name}</strong>
                    <small>{i === 0 ? "AI developer tools" : "Local networking"}</small>
                  </span>
                  <ArrowUpRight size={21} />
                </a>
              ))}
            </div>
          </div>
        </section>
        <ProjectLab
          project={project}
          filter={filter}
          choose={setProject}
          changeFilter={setFilter}
        />
        {/* Experience */}
        <section id="experience" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 relative">
            <div className="reveal mb-10">
              <p className="eyebrow">Experience</p>
              <h2 className="section-title">Research &amp; training.</h2>
            </div>
            <div className="stagger grid gap-5 md:grid-cols-3">
              <InfoCard
                icon={
                  <div className="institution-logos">
                    <img src={iitjLogo} alt="IIT Jodhpur" />
                    <img src={spritLogo} alt="SPriT Lab" />
                  </div>
                }
                title="Research internship"
              >
                <p className="font-medium">SPriT Lab, IIT Jodhpur</p>
                <p className="text-sm text-primary">Research Intern · AI Engineering</p>
                <p className="text-xs text-muted-foreground">Summer 2026</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  I studied how poisoned documents can mislead retrieval-augmented generation
                  systems. I compared published defenses and examined when an assistant should
                  withhold an answer because its sources disagree.
                </p>
              </InfoCard>
              <InfoCard icon={<Code2 className="h-5 w-5 text-primary" />} title="Freelance">
                <p className="font-medium">Scaler</p>
                <p className="text-sm text-primary">AI Training</p>
                <p className="text-xs text-muted-foreground">Nov 2025 – Jan 2026</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  I evaluated model responses, annotated examples and prepared structured datasets
                  for AI training.
                </p>
              </InfoCard>
              <InfoCard
                icon={<GraduationCap className="h-5 w-5 text-primary" />}
                title="Academic internship"
              >
                <p className="font-medium">IBM SkillsBuild</p>
                <p className="text-sm text-primary">Data Analytics with AI</p>
                <p className="text-xs text-muted-foreground">Aug – Sep 2026 · Six weeks</p>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  I used ten years of survey data to study interstate migration. For my capstone, I
                  removed overlapping records and compared models on data from later years.
                </p>
              </InfoCard>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 relative">
            <div className="reveal">
              <p className="eyebrow">Skills</p>
              <h2 className="section-title">My toolkit.</h2>
            </div>
            <TechBanner />
            <div className="stagger mt-5 grid gap-5 md:grid-cols-3">
              {Object.entries(skills).map(([group, items]) => (
                <div
                  key={group}
                  className="reveal rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <p className="text-sm font-medium text-primary">{group}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <TechLabel key={s} name={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Credentials />

        {/* Timeline */}
        <section id="timeline" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 relative">
            <div className="reveal mb-12">
              <p className="eyebrow">Journey</p>
              <h2 className="section-title">Milestones.</h2>
            </div>
            <Timeline entries={timeline} />
          </div>
        </section>

        {/* Affiliations */}
        <section id="affiliations" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 relative">
            <div className="reveal mb-10">
              <p className="eyebrow">Affiliations</p>
              <h2 className="section-title">Institutes &amp; labs.</h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                My academic and research affiliations.
              </p>
            </div>
            <Affiliations />
          </div>
        </section>

        {/* About */}
        <section id="about" className="transition-colors duration-500">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 relative">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <div className="mb-6">
                  <ProfileAvatar size="inline" />
                </div>
                <p className="eyebrow">About</p>
                <h2 className="section-title">A little about me.</h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  I&apos;m a final-year Information Technology student at NIT Karnataka, Surathkal.
                  I work across Python, SQL and TypeScript, from preparing the data to building the
                  interface.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  At SPriT Lab, IIT Jodhpur, I studied what happens when an AI assistant retrieves
                  misleading evidence. In Omniac RAG, I built checks that connect each claim to a
                  source and flag contradictions before the assistant replies.
                </p>
              </div>
              <div className="grid gap-4 content-center">
                <InfoCard
                  icon={
                    <div className="institution-logos">
                      <img src={nitkLogo} alt="NIT Karnataka" />
                    </div>
                  }
                  title="Education"
                >
                  <p className="font-medium">
                    National Institute of Technology Karnataka, Surathkal
                  </p>
                  <p className="text-sm text-muted-foreground">
                    B.Tech, Information Technology · Aug 2023 – May 2027 (expected)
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
          <div className="mx-auto max-w-6xl px-6 py-16 relative">
            <div
              className="reveal relative overflow-hidden rounded-3xl border border-border bg-card p-5 sm:p-10 md:p-14"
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
            <span>
              © {new Date().getFullYear()} Laxminarayan Sahu · Updated {__BUILD_DATE__}
            </span>
          </div>
        </footer>

        <button
          type="button"
          aria-label="Back to top"
          data-show={showTop}
          tabIndex={showTop ? 0 : -1}
          onClick={() =>
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
          }
          className="to-top fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-lg backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </main>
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

  return (
    <div className="milestones">
      <div className="milestone-filters" role="group" aria-label="Filter milestones by year">
        {["All", ...years].map((y) => (
          <button key={y} aria-pressed={selected === y} onClick={() => setSelected(y)}>
            {y}
          </button>
        ))}
        {canReorder && <span>Drag the handle to reorder</span>}
      </div>
      <div ref={wrapRef} className="milestone-list-wrap">
        <div className="milestone-progress" aria-hidden="true" />
        <ul className="milestone-list">
          {visible.map((e) => {
            const id = entryId(e);
            return (
              <li
                key={id}
                className={
                  "milestone-item" +
                  (dragId === id ? " is-dragging" : "") +
                  (overId === id ? " is-over" : "")
                }
                onDragOver={(ev) => {
                  if (canReorder && dragId) {
                    ev.preventDefault();
                    setOverId(id);
                  }
                }}
                onDragLeave={() => setOverId(null)}
                onDrop={(ev) => {
                  if (canReorder) {
                    ev.preventDefault();
                    onDrop(id);
                  }
                }}
              >
                <span className={"milestone-dot " + e.kind} aria-hidden="true" />
                <article className="milestone-card">
                  <div className="milestone-meta">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{e.year}</span>
                    <span className="milestone-kind">{e.kind}</span>
                    {canReorder && (
                      <button
                        type="button"
                        draggable
                        title="Drag to reorder"
                        aria-label={"Drag to reorder " + e.title}
                        onDragStart={(ev) => {
                          setDragId(id);
                          ev.dataTransfer.effectAllowed = "move";
                          ev.dataTransfer.setData("text/plain", id);
                        }}
                        onDragEnd={() => {
                          setDragId(null);
                          setOverId(null);
                        }}
                      >
                        <GripVertical size={17} />
                      </button>
                    )}
                  </div>
                  <div className="milestone-body">
                    {e.logo && (
                      <span className="milestone-logo">
                        <img src={e.logo} alt="" loading="lazy" />
                      </span>
                    )}
                    <div>
                      <h3>{e.title}</h3>
                      <p>{e.subtitle}</p>
                    </div>
                  </div>
                </article>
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
      const { supabase } = await import("@/integrations/supabase/client");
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
      className="rounded-2xl border border-border bg-background/40 p-4 sm:p-6 backdrop-blur"
      noValidate
    >
      <p className="eyebrow">Send a message</p>
      <div className="mt-4 space-y-3">
        <div>
          <Input
            aria-label="Your name"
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
            aria-label="Your email"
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
            aria-label="Your message"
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
