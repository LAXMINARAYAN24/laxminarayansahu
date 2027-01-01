import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Workflow,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { filters, projects, type Filter, type Project } from "@/projects";
import { TechStack } from "./TechLabel";

type LabProps = {
  project: Project;
  filter: Filter;
  choose: (project: Project) => void;
  changeFilter: (filter: Filter) => void;
};

function Source({ project }: { project: Project }) {
  return project.links?.map((link) => (
    <a key={link.href} href={link.href} rel="noreferrer" target="_blank" className="source-link">
      <Github size={16} />
      {link.label}
      <ArrowUpRight size={14} />
    </a>
  ));
}

const number = (n: number) => String(n).padStart(2, "0");

function ProjectFlow({ project }: { project: Project }) {
  const [step, setStep] = useState(0);
  return (
    <div className="flow-map">
      <div className="flow-label">
        <Workflow size={15} /> How it works{" "}
        <span>
          Step {step + 1} / {project.flow.length}
        </span>
      </div>
      <div role="group" className="flow-steps" aria-label={project.name + " workflow"}>
        {project.flow.map(([Icon, label], i) => (
          <button
            key={label}
            type="button"
            className="flow-point"
            aria-pressed={step === i}
            onClick={() => setStep(i)}
          >
            <span>
              <Icon size={25} strokeWidth={1.65} />
            </span>
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="flow-caption" key={step}>
        {project.flow[step][2]}
      </p>
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger className="bright-button">
        View details <ArrowUpRight size={17} />
      </DialogTrigger>
      <DialogContent className="project-dialog max-w-2xl overflow-y-auto max-h-[90dvh] p-6 sm:p-9">
        <p className="eyebrow">{project.tag}</p>
        <DialogTitle className="text-3xl font-semibold tracking-tight">{project.name}</DialogTitle>
        <span className="text-sm text-muted-foreground">{project.period}</span>
        <DialogDescription className="text-base leading-relaxed">
          {project.details}
        </DialogDescription>
        <TechStack items={project.stack} />
        <Source project={project} />
      </DialogContent>
    </Dialog>
  );
}

export function ProjectLab({ project, filter, choose, changeFilter }: LabProps) {
  const visible = filter === "All" ? projects : projects.filter((p) => p.tag === filter);
  const position = visible.indexOf(project);
  function selectFilter(next: Filter) {
    changeFilter(next);
    if (next !== "All" && next !== project.tag) choose(projects.find((p) => p.tag === next)!);
  }
  function browse(dir: number) {
    choose(visible[(position + dir + visible.length) % visible.length]);
  }
  return (
    <section id="work" className="lab mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="lab-heading">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">
            Systems <em>Lab.</em>
          </h2>
        </div>
        <p>Choose a project, then select a step to see how it works.</p>
      </div>
      <div className="lab-filters" role="group" aria-label="Filter projects">
        {filters.map((label) => (
          <button key={label} onClick={() => selectFilter(label)} aria-pressed={filter === label}>
            {label}
          </button>
        ))}
      </div>
      <div className="lab-grid">
        <div className="project-index glass" role="group" aria-label="Projects">
          {visible.map((p) => (
            <button key={p.name} aria-pressed={p === project} onClick={() => choose(p)}>
              <span>{number(projects.indexOf(p) + 1)}</span>
              {p.name}
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        <select
          className="project-picker"
          aria-label="Choose project"
          value={project.name}
          onChange={(e) => choose(visible.find((p) => p.name === e.target.value)!)}
        >
          {visible.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
        <article className="lab-panel glass">
          <div className="lab-controls">
            <span>{project.tag}</span>
            <div>
              {number(position + 1)} / {number(visible.length)}
            </div>
            <button
              aria-label="Previous project"
              className="icon-button"
              disabled={visible.length === 1}
              onClick={() => browse(-1)}
            >
              <ChevronLeft size={17} />
            </button>
            <button
              aria-label="Next project"
              className="icon-button"
              disabled={visible.length === 1}
              onClick={() => browse(1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
          <div className="project-overview" key={project.name}>
            <h3 aria-live="polite">{project.name}</h3>
            <p>{project.blurb}</p>
            <div className="project-context">
              <span className="project-period">{project.period}</span>
              <details>
                <summary>Project overview</summary>
                <p>{project.details}</p>
              </details>
            </div>
            <ProjectFlow project={project} />
            <TechStack items={project.stack} />
          </div>
          <div className="lab-actions">
            <ProjectDetails project={project} />
            <Source project={project} />
          </div>
        </article>
      </div>
    </section>
  );
}
