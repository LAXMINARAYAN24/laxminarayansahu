import type { LucideIcon } from "lucide-react";
import {
  MessagesSquare,
  FolderSync,
  FileCheck2,
  FolderOpen,
  ShieldCheck,
  MonitorCheck,
  Database,
  ChartNoAxesCombined,
  Map,
  Search,
  Layers,
  BookOpenCheck,
  ScanLine,
  Sparkles,
  ScanSearch,
  FileText,
  BrainCircuit,
  Kanban,
  AudioLines,
  ChartNoAxesColumn,
  Music2,
  Mic,
  Code2,
  ChartPie,
  Image,
  Grid2X2,
  Contrast,
  LockKeyhole,
  EyeOff,
} from "lucide-react";
export const filters = ["All", "AI", "Full-Stack", "Vision", "Security", "Networking"] as const;
export type Filter = (typeof filters)[number];

export type Stage = [icon: LucideIcon, label: string, description: string];
export type Project = {
  name: string;
  period: string;
  blurb: string;
  details: string;
  stack: string[];
  tag: Exclude<Filter, "All">;
  links?: { label: string; href: string }[];
  flow: [Stage, Stage, Stage];
};

export const projects: Project[] = [
  {
    name: "MCP Shared Workspace",
    period: "Nov – Dec 2026 · Open source · MIT license",
    blurb:
      "Pick up a coding task in a new AI chat or hand it off to a trusted teammate in the same hosted workspace.",
    details:
      "This FastMCP server offers 18 tools. Twelve manage shared UTF-8 files, check file hashes with SHA-256 before applying patches, and save checkpoints and handoff notes. Six optional tools run approved Python commands, tests and builds, start or stop console apps, and read logs in an offline Wasmtime/WASI guest with read-only project files.",
    stack: ["Python", "FastMCP", "Wasmtime", "WASI", "PowerShell", "Tailscale"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/mcp-shared-workspace" }],
    flow: [
      [
        MessagesSquare,
        "AI session",
        "An MCP client connects to the Python server and reads the current project checkpoint.",
      ],
      [
        FolderSync,
        "Workspace",
        "FastMCP exposes the shared files. A SHA-256 check catches stale file versions before a patch.",
      ],
      [
        FileCheck2,
        "Handoff",
        "A teammate opens a fresh chat and can pick up from the saved files and handoff notes.",
      ],
    ],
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
    flow: [
      [
        FolderOpen,
        "Sender",
        "Choose a folder once. Nearby PCs discover the sender through a UDP announcement.",
      ],
      [
        ShieldCheck,
        "Approval",
        "The two users compare their six-digit codes. The sender approves the request and files travel over TLS.",
      ],
      [
        MonitorCheck,
        "Receiver",
        "The receiving PC verifies 4 MiB chunks. A dropped connection can resume from the last verified chunk.",
      ],
    ],
  },
  {
    name: "Migration Risk Analytics",
    period: "Aug – Sep 2026",
    blurb:
      "Which factors help predict a move across state lines? I compared three models using ten years of US survey data.",
    details:
      "For my IBM SkillsBuild capstone, I analyzed 1,405,496 Current Population Survey records from 2010–2019. I corrected a migration label, removed predictors that revealed the outcome and excluded 88,701 overlapping records from earlier data splits. On 264,173 held-out records, the selected gradient boosting model reached 0.0475 average precision, a 21.1% relative improvement over logistic regression.",
    stack: ["Python", "pandas", "scikit-learn", "React", "Matplotlib"],
    tag: "AI",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/LAXMINARAYAN24/IBM-SkillsBuild-Migration-Risk-Analytics",
      },
    ],
    flow: [
      [
        Database,
        "Survey data",
        "Prepare age and income features and separate respondents by time to avoid overlap.",
      ],
      [
        ChartNoAxesCombined,
        "Risk model",
        "Compare logistic regression with two gradient boosting models using 2016–2017 validation data.",
      ],
      [
        Map,
        "Dashboard",
        "React displays migration patterns and risk summaries from the exported data.",
      ],
    ],
  },
  {
    name: "Omniac RAG",
    period: "2026",
    blurb:
      "A local assistant that cites its sources and can withhold an answer when the evidence is weak.",
    details:
      "I combined keyword and vector search, then reranked passages before sending them to Ollama. A DeBERTa model checks whether the passages support each claim. The assistant flags conflicting evidence and audits its citations. I evaluated the prototype against five baselines across seven test scenarios.",
    stack: ["Python", "React", "Node.js", "Ollama", "BM25", "RAG"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/OmaniacRAG" }],
    flow: [
      [
        Search,
        "Question",
        "Use the query to retrieve passages with both keyword search and dense embeddings.",
      ],
      [
        Layers,
        "Reranking",
        "Merge results with reciprocal rank fusion and rerank the strongest passages.",
      ],
      [
        BookOpenCheck,
        "Evidence",
        "Check generated claims against the sources and withhold an answer when evidence is insufficient.",
      ],
    ],
  },
  {
    name: "Medical Image Denoising",
    period: "2026",
    blurb:
      "A research prototype that removes image noise before a classifier evaluates the result.",
    details:
      "A U-Net-style autoencoder reconstructs noisy images. I compare the output with reference images using PSNR, SSIM and error measures, then pass it to a CNN for classification. The project includes synthetic test images and has no clinical validation.",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy", "Matplotlib"],
    tag: "Vision",
    links: [
      { label: "GitHub", href: "https://github.com/LAXMINARAYAN24/MedicalImageDenoisingPipeline" },
    ],
    flow: [
      [ScanLine, "Input", "Start with a noisy image or a synthetic sample for testing."],
      [
        Sparkles,
        "Denoising",
        "A U-Net-style autoencoder reconstructs an image and its quality is measured against the reference.",
      ],
      [
        ScanSearch,
        "Classifier",
        "A CNN predicts a normal or abnormal label for research evaluation. The model has no clinical validation.",
      ],
    ],
  },
  {
    name: "AI Job Tracker",
    period: "Jan – Apr 2025",
    blurb:
      "Compare a résumé with job descriptions, review suggested edits and track applications on a Kanban board.",
    details:
      "Gemini compares an uploaded résumé with the requirements of a role and suggests edits. Applicants can save matching roles, record notes and reminders, and move applications from saved to offer.",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Gemini API"],
    tag: "Full-Stack",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/JobTrack-AI" }],
    flow: [
      [FileText, "Résumé", "Parse an uploaded résumé and the target job description."],
      [
        BrainCircuit,
        "Matching",
        "Gemini suggests edits and identifies roles that fit the applicant.",
      ],
      [Kanban, "Tracker", "Track applications on a Kanban board and record reminders and notes."],
    ],
  },
  {
    name: "Music Style Classification",
    period: "Jul – Nov 2024",
    blurb: "I compared three approaches to recognizing musical genres from short audio clips.",
    details:
      "I extracted mel spectrograms and MFCCs from the GTZAN dataset, then compared a convolutional neural network with a support vector machine and a random forest. A confusion matrix shows which genres the models mix up.",
    stack: ["Python", "TensorFlow", "Keras", "Librosa", "scikit-learn", "NumPy"],
    tag: "AI",
    links: [
      { label: "GitHub", href: "https://github.com/LAXMINARAYAN24/MUSIC-STYLE-CLASSIFICATiION" },
    ],
    flow: [
      [AudioLines, "Audio", "Extract features from audio clips in the GTZAN dataset."],
      [ChartNoAxesColumn, "Features", "Use mel spectrograms and MFCCs to represent the sound."],
      [
        Music2,
        "Genre",
        "Compare the CNN with classical classifiers and inspect the confusion matrix.",
      ],
    ],
  },
  {
    name: "VoiceViz",
    period: "Feb – Mar 2026",
    blurb: "Ask a question by voice or text and explore the answer in a table or chart.",
    details:
      "VoiceViz inspects a PostgreSQL or MySQL schema and translates the question into SQL. It checks for a SELECT statement before execution. Users can browse tables, revisit queries and compare results in bar, line, area or pie charts. Supabase handles sign-in and row-level access policies.",
    stack: ["React", "TypeScript", "SQL", "Vite", "Tailwind", "Supabase", "Web Speech API"],
    tag: "AI",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/VoiceViz" }],
    flow: [
      [Mic, "Voice", "Capture a spoken question with the Web Speech API."],
      [Code2, "SQL", "Use the database schema to turn the question into a query."],
      [
        ChartPie,
        "Results",
        "Display the results in a chart or table, with an assistant for follow-up questions.",
      ],
    ],
  },
  {
    name: "ABMHE Image Enhancement",
    period: "Jan – May 2026",
    blurb:
      "Improve local contrast in unevenly lit images while softening the seams between regions.",
    details:
      "I split an image into overlapping blocks and adjusted the contrast using each block’s brightness distribution. Hanning windows blend adjacent blocks. I compared the result with standard histogram equalization methods.",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy"],
    tag: "Vision",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/ABMHE" }],
    flow: [
      [Image, "Image", "Divide the image into overlapping blocks to capture local variations."],
      [Grid2X2, "Equalization", "Apply adaptive histogram equalization to each block."],
      [Contrast, "Contrast", "Blend neighboring blocks with Hanning windows to soften boundaries."],
    ],
  },
  {
    name: "Steg-Drop",
    period: "Mar – Apr 2026",
    blurb: "Hide an encrypted message or file in an image, then recover it with a password.",
    details:
      "Steg-Drop processes files in memory. It checks image capacity, encrypts the payload with AES-256-GCM and uses OpenCV to find textured areas for embedding. The output is a lossless PNG. During recovery, an authentication check detects an incorrect password or altered payload.",
    stack: ["Python", "FastAPI", "OpenCV", "NumPy", "pycryptodome"],
    tag: "Security",
    links: [{ label: "GitHub", href: "https://github.com/LAXMINARAYAN24/Steg-Drop" }],
    flow: [
      [LockKeyhole, "File", "Encrypt the payload in memory with AES-256-GCM."],
      [
        ScanSearch,
        "Edge map",
        "Find textured regions of the cover image using Canny edge detection.",
      ],
      [
        EyeOff,
        "Cover image",
        "After checking capacity, embed the encrypted bytes in the selected regions.",
      ],
    ],
  },
];
