import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  Keyboard,
  Maximize2,
  Users,
  Trophy,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

type Proof = { title: string; image: string; href?: string };
type Credential = {
  name: string;
  type: string;
  description: string;
  icon: LucideIcon;
  proofs: Proof[];
};

const badges = [
  [
    "agents",
    "Make Agentic AI Work for You",
    "make-agentic-ai-work-for-you-was-issued-by-activity-7495223854387130368-FuQz",
  ],
  [
    "llms",
    "Generative AI Essentials: Using LLMs to Work with Data",
    "generative-ai-essentials-using-llms-to-work-activity-7495223749298855936-O8gs",
  ],
  [
    "getting-started",
    "Getting Started with Data",
    "getting-started-with-data-was-issued-by-ibm-activity-7495223667308511232-b1gG",
  ],
  [
    "data",
    "Data Fundamentals",
    "data-fundamentals-was-issued-by-ibm-skillsbuild-activity-7495150689564639232-vo_N",
  ],
];

const modules = [
  ["rag", "Introduction to Retrieval-Augmented Generation"],
  ["llm-intro", "Introduction to Large Language Models"],
  ["ai-agents", "Unleashing the Power of AI Agents"],
  ["multiagent", "The Rise of Multiagent Systems"],
  ["classifying", "Classifying Data Using IBM Granite"],
  ["summarizing", "Summarizing Data Using IBM Granite"],
  ["analytics", "Supercharge Your Data Analytics with Generative AI"],
];

const credentials: Credential[] = [
  {
    icon: Award,
    name: "IBM SkillsBuild",
    type: "Training · Aug – Sep 2026",
    description:
      "I completed the Data Analytics with AI learning plan and a six-week internship program with IBM SkillsBuild, AICTE and BharatCares.",
    proofs: [
      {
        title: "Data Analytics with AI",
        image: "/credentials/ibm-training.jpg",
        href: "https://drive.google.com/file/d/12V1Y1-JL2CVcBZzB67Ek_btRvpjYqXX6/view?usp=sharing",
      },
      { title: "Learning plan completion", image: "/credentials/skillsbuild.jpg" },
    ],
  },
  {
    icon: GraduationCap,
    name: "SPriT Lab, IIT Jodhpur",
    type: "Research · Summer 2026",
    description:
      "I studied how poisoned documents affect retrieval-augmented generation and compared approaches to detecting unreliable evidence.",
    proofs: [
      { title: "Research Internship · SPriT Lab, IIT Jodhpur", image: "/credentials/sprit.jpg" },
    ],
  },
  {
    icon: Trophy,
    name: "HackerRank Orchestrate",
    type: "Competition · Aug 2026",
    description:
      "I built and deployed an AI agent for HackerRank Orchestrate and ranked 315 out of 1,983 participants.",
    proofs: [{ title: "HackerRank Orchestrate", image: "/credentials/orchestrate.png" }],
  },
  {
    icon: Code2,
    name: "HackIndia",
    type: "Participation · Sep 2026",
    description:
      "I participated in HackIndia’s online AI-First Startup Hackathon as a member of team icode.",
    proofs: [{ title: "AI-First Startup Hackathon", image: "/credentials/hackindia.jpg" }],
  },
  {
    icon: Users,
    name: "Unstop Campus Champion",
    type: "Leadership · Sep 2026",
    description:
      "I joined the Campus Champions program at NIT Karnataka, Surathkal. This letter records my onboarding.",
    proofs: [{ title: "Campus Champion onboarding letter", image: "/credentials/unstop.jpg" }],
  },
  {
    icon: Keyboard,
    name: "Typing.com",
    type: "Assessments · Sep – Nov 2026",
    description:
      "I completed the beginner unit at 31 WPM with 94% accuracy, then achieved 49 WPM with 96% accuracy on the assessment.",
    proofs: [
      { title: "Beginner assessment", image: "/credentials/assessment.jpg" },
      { title: "Beginner unit", image: "/credentials/beginner.jpg" },
    ],
  },
  {
    icon: BadgeCheck,
    name: "IBM digital badges",
    type: "4 badges · Aug 2026",
    description:
      "These SkillsBuild badges cover AI agents, working with data using language models and the fundamentals of data analysis.",
    proofs: badges.map(([id, title, post]) => ({
      title,
      image: "/badges/" + id + ".png",
      href: "https://www.linkedin.com/posts/laxminarayan-sahu-49294227b_" + post,
    })),
  },
  {
    icon: BookOpen,
    name: "IBM learning modules",
    type: "7 digital stickers · Aug 2026",
    description:
      "I explored retrieval, language models, multiagent systems and ways to classify and summarize data with IBM Granite.",
    proofs: modules.map(([id, title]) => ({ title, image: "/badges/" + id + ".png" })),
  },
];

function ProofViewer({ proof, issuer }: { proof: Proof; issuer: string }) {
  const [zoomed, setZoomed] = useState(false);
  const badge = proof.image.startsWith("/badges/");
  return (
    <Dialog onOpenChange={() => setZoomed(false)}>
      <DialogTrigger className="proof-image" aria-label={"Enlarge " + proof.title}>
        <img src={proof.image} alt={proof.title} loading="lazy" />
        <span>
          <Maximize2 size={15} /> Enlarge
        </span>
      </DialogTrigger>
      <DialogContent className="proof-modal">
        <DialogTitle>{proof.title}</DialogTitle>
        <DialogDescription>
          {issuer} · {badge ? "Digital artwork" : "Document preview"}
        </DialogDescription>
        <div className="proof-scroll" tabIndex={0} aria-label="Document image">
          <img data-zoomed={zoomed} src={proof.image} alt={proof.title + " from " + issuer} />
        </div>
        <button type="button" className="proof-action" onClick={() => setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut size={17} /> : <ZoomIn size={17} />}{" "}
          {zoomed ? "Fit to screen" : "Zoom in"}
        </button>
      </DialogContent>
    </Dialog>
  );
}

export function Credentials() {
  const [selected, setSelected] = useState(0);
  const [page, setPage] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const current = credentials[selected];
  const { proofs } = current;
  const proof = proofs[page];
  const hasBadges = proof.image.startsWith("/badges/");
  function choose(index: number) {
    if (index !== selected) {
      setSelected(index);
      setPage(0);
    }
    const viewer = panel.current;
    if (!viewer) return;
    const stacked = window.matchMedia("(max-width: 820px)").matches;
    if (stacked) viewer.focus({ preventScroll: true });
    const bounds = viewer.getBoundingClientRect();
    if (stacked || bounds.top < 90 || bounds.bottom > window.innerHeight) {
      viewer.scrollIntoView({ block: "start" });
    }
  }
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <p className="eyebrow">Credentials</p>
      <h2 className="section-title">
        Certificates &amp; <em>badges.</em>
      </h2>
      <div className="credentials-layout">
        <article
          className="credential-feature glass"
          ref={panel}
          tabIndex={-1}
          id="credential-viewer"
          aria-label="Selected credential"
        >
          <div className="proof-toolbar">
            <span className="credential-kicker">
              <current.icon size={18} />
              {current.name}
            </span>
            <button
              type="button"
              className="choose-proof"
              onClick={() => {
                options.current
                  ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
                  ?.focus({ preventScroll: true });
                options.current?.scrollIntoView({ block: "start" });
              }}
            >
              Browse
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h3>{proof.title}</h3>
          </div>
          <ProofViewer key={proof.image} proof={proof} issuer={current.name} />
          {proofs.length > 1 && (
            <div className="proof-pages">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous document"
                onClick={() => setPage((page + proofs.length - 1) % proofs.length)}
              >
                <ChevronLeft size={19} />
              </button>
              <div className="proof-choices">
                {proofs.map((p, index) => (
                  <button
                    key={p.image}
                    aria-label={p.title}
                    title={p.title}
                    aria-pressed={index === page}
                    onClick={() => setPage(index)}
                  >
                    {hasBadges ? <img alt="" loading="lazy" src={p.image} /> : p.title}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Next document"
                onClick={() => setPage((page + 1) % proofs.length)}
              >
                <ChevronRight size={19} />
              </button>
            </div>
          )}
          <p>{current.description}</p>
          <div className="proof-links">
            {proof.href && (
              <a href={proof.href} target="_blank" rel="noreferrer">
                {hasBadges ? "View on LinkedIn" : "Original certificate"}
                <ArrowUpRight size={16} />
              </a>
            )}
            {current.name.startsWith("IBM") && (
              <a
                href="https://www.credly.com/users/laxminarayan-sahu.ea30b0f6"
                target="_blank"
                rel="noreferrer"
              >
                Credly profile <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </article>
        <div
          className="activity-list glass"
          role="group"
          aria-label="Choose a credential"
          ref={options}
        >
          {credentials.map(({ icon: Icon, name, type, proofs: items }, index) => (
            <button
              key={name}
              type="button"
              aria-controls="credential-viewer"
              aria-pressed={selected === index}
              onClick={() => choose(index)}
            >
              <Icon size={20} aria-hidden="true" />
              <span>
                <small>{type}</small>
                <strong>{name}</strong>
              </span>
              {items.length > 1 && <span className="proof-count">{items.length}</span>}
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
