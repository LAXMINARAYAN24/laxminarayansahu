import {
  ArrowDownWideNarrow,
  AudioLines,
  Binary,
  Boxes,
  BrainCircuit,
  Braces,
  ChartNoAxesCombined,
  Cloud,
  Database,
  DatabaseZap,
  FileCheck2,
  GitMerge,
  Image,
  KeyRound,
  Layers,
  LockKeyhole,
  MessageSquareText,
  Network,
  Search,
  Server,
  SlidersHorizontal,
  TextSearch,
  Workflow,
  type LucideIcon,
} from "lucide-react";

// Marks are served locally. Source details are in public/tech/credits.txt.
const marks: Record<string, string> = {
  Python: "python",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "C++": "cplusplus",
  HTML: "html5",
  CSS: "css",
  Ollama: "ollama",
  "Hugging Face": "huggingface",
  pandas: "pandas",
  NumPy: "numpy",
  "scikit-learn": "scikitlearn",
  PyTorch: "pytorch",
  TensorFlow: "tensorflow",
  Matplotlib: "matplotlib",
  Seaborn: "seaborn",
  React: "react",
  "Node.js": "nodejs",
  Express: "express",
  "Express.js": "express",
  FastAPI: "fastapi",
  Tailwind: "tailwindcss",
  "Tailwind CSS": "tailwindcss",
  FastMCP: "fastmcp",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Supabase: "supabase",
  Git: "git",
  GitHub: "github",
  Linux: "linux-tux",
  OpenCV: "opencv",
  Wasmtime: "wasm",
  WASI: "wasi.png",
  CustomTkinter: "customtkinter.ico",
  EJS: "ejs",
  "Gemini API": "gemini",
  Keras: "keras",
  Librosa: "librosa.png",
  Vite: "vite-icon",
  pycryptodome: "pycryptodome.png",
  PowerShell: "powershell",
  Tailscale: "tailscale",
};

const concepts: Record<string, LucideIcon> = {
  "Problem-Solving": BrainCircuit,
  "Analytical Skills": ChartNoAxesCombined,
  Communication: MessageSquareText,
  AWS: Cloud,
  OpenAI: BrainCircuit,
  LangChain: Workflow,
  SQL: Database,
  RAG: TextSearch,
  "Hybrid Retrieval": GitMerge,
  BM25: Search,
  "Neural Reranking": ArrowDownWideNarrow,
  "NLI Verification": FileCheck2,
  "Prompt Engineering": MessageSquareText,
  "REST APIs": Server,
  Authentication: KeyRound,
  "Feature Engineering": SlidersHorizontal,
  "Model Evaluation": ChartNoAxesCombined,
  "Image Processing": Image,
  CNNs: BrainCircuit,
  "Data Structures & Algorithms": Workflow,
  OOP: Boxes,
  DBMS: DatabaseZap,
  "TCP/UDP": Network,
  TLS: LockKeyhole,
  "Web Speech API": AudioLines,
  NLP: Braces,
  Classification: Layers,
};

export function TechLabel({ name }: { name: string }) {
  const mark = marks[name];
  const Icon = concepts[name] ?? Binary;
  return (
    <span className="tech-label">
      {mark ? (
        <img
          alt=""
          width="18"
          height="18"
          loading="lazy"
          data-mark={mark}
          src={"/tech/" + (mark.includes(".") ? mark : mark + ".svg")}
        />
      ) : (
        <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
      )}
      {name}
    </span>
  );
}

export function TechStack({ items }: { items: string[] }) {
  return (
    <div className="stack-tags">
      {items.map((name) => (
        <TechLabel key={name} name={name} />
      ))}
    </div>
  );
}
