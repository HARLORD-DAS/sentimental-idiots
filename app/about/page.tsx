import {
  Cpu,
  Database,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { SimulationBanner } from "@/components/SimulationBanner";

const OBJECTIVES = [
  "Deliver a polished, dark-navy futuristic AI dashboard experience ready for immediate stakeholder demos.",
  "Demonstrate interactive image upload, drag-and-drop preview, and simulated seven-emotion confidence scoring.",
  "Integrate genuine browser MediaDevices webcam preview and frame capture without backend dependencies.",
  "Visualize multi-category emotion metrics using responsive Recharts pie, bar, and donut charts.",
  "Persist simulated analysis runs locally via browser localStorage with full search and filter controls.",
];

const TECH_STACK = [
  { name: "Next.js 14 (App Router)", role: "Routing, SSR/CSR architecture & Vercel optimization" },
  { name: "React 18 & TypeScript", role: "Strictly typed interactive client components" },
  { name: "Tailwind CSS", role: "Dark navy glassmorphism, gradients & responsive layout" },
  { name: "Recharts", role: "Interactive Pie, Bar, and Donut emotion charts" },
  { name: "Lucide React", role: "Crisp vector iconography across navigation and cards" },
  { name: "Web MediaDevices & LocalStorage", role: "Browser webcam preview & client-side history" },
];

const FUTURE_ENHANCEMENTS = [
  {
    title: "Client-Side WebAssembly / ONNX Inference",
    detail:
      "Run quantized facial landmark and expression classification models directly inside the browser using ONNX Runtime Web or WebGPU.",
  },
  {
    title: "Dedicated FastAPI + PyTorch Microservice",
    detail:
      "Connect an external inference API for multi-face bounding box detection, age/pose estimation, and batch processing.",
  },
  {
    title: "Cloud Persistence & Team Workspaces",
    detail:
      "Replace localStorage with PostgreSQL/Supabase storage, role-based access control, and downloadable PDF audit reports.",
  },
  {
    title: "Temporal Video Timeline Analytics",
    detail:
      "Track frame-by-frame valence shifts across uploaded video clips with interactive scrubbing.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <SimulationBanner message="SentimentalVision is strictly a frontend UI/UX prototype. Every emotion score and analytics chart uses local sample datasets or simulated client-side generation." />

      {/* Project Overview */}
      <section className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-cyan-300">
          <Sparkles className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">
            Project Overview
          </span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white">
          AI-Powered Facial Emotion Analysis Platform (Frontend Prototype)
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          This application presents a production-grade Next.js frontend
          interface for an AI facial emotion recognition suite. Designed with a
          dark-navy cyber aesthetic, electric-blue and neon-purple gradients,
          and glassmorphic cards, it enables teams to preview workflows—including
          image upload, live browser camera capture, interactive analytics, and
          searchable history—before provisioning costly GPU inference backends.
        </p>
      </section>

      {/* Objectives & Tech Stack */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-violet-400" />
            <h3 className="text-base font-semibold text-white">
              Key Prototype Objectives
            </h3>
          </div>
          <ul className="space-y-3">
            {OBJECTIVES.map((obj) => (
              <li
                key={obj}
                className="flex items-start gap-2.5 text-sm text-slate-300"
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan-400" />
            <h3 className="text-base font-semibold text-white">
              Technology Stack
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl border border-white/10 bg-navy-950/60 p-3.5"
              >
                <p className="text-sm font-semibold text-white">{tech.name}</p>
                <p className="mt-1 text-xs text-slate-400">{tech.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Flow */}
      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <Cpu className="h-5 w-5 text-cyan-400" />
          <h3 className="text-base font-semibold text-white">
            Frontend-Only Architecture
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              1. Presentation Layer
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              Next.js App Router client pages styled with Tailwind CSS
              glassmorphism, Lucide icons, and Recharts visualizations.
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              2. Browser Hardware &amp; Simulation
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              FileReader image previews, MediaDevices webcam preview, and
              deterministic placeholder emotion scoring—zero server calls.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Database className="h-3.5 w-3.5" />
              3. Local State &amp; Storage
            </div>
            <p className="mt-1.5 text-sm text-slate-300">
              React hooks paired with guarded localStorage persistence synchronize
              simulated runs between Analysis, Dashboard, and History.
            </p>
          </div>
        </div>
      </section>

      {/* Future Enhancements */}
      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <Rocket className="h-5 w-5 text-amber-400" />
          <h3 className="text-base font-semibold text-white">
            Future Production Enhancements
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {FUTURE_ENHANCEMENTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-navy-950/60 p-4"
            >
              <h4 className="text-sm font-semibold text-white">{item.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
