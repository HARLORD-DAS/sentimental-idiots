import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Camera,
  History,
  Info,
  LayoutDashboard,
  ScanFace,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EMOTION_LIST, EMOTION_META } from "@/lib/sampleData";
import { SimulationBanner } from "@/components/SimulationBanner";

const MODULES = [
  {
    href: "/dashboard",
    title: "Executive Dashboard",
    description:
      "Monitor total faces analyzed, happy/sad/neutral percentages, distribution charts, weekly trends, and recent activity.",
    icon: LayoutDashboard,
    accent: "from-violet-500/20 to-indigo-500/20 text-violet-300",
  },
  {
    href: "/analysis",
    title: "Facial Emotion Analysis",
    description:
      "Drag-and-drop image upload or sample portraits with animated scan previews and simulated confidence score bars.",
    icon: ScanFace,
    accent: "from-cyan-500/20 to-blue-500/20 text-cyan-300",
  },
  {
    href: "/webcam",
    title: "Live Camera Preview",
    description:
      "Request webcam access via the browser MediaDevices API, preview live video, inspect status, and capture snapshots.",
    icon: Camera,
    accent: "from-emerald-500/20 to-teal-500/20 text-emerald-300",
  },
  {
    href: "/analytics",
    title: "Emotion Analytics",
    description:
      "Interactive pie, bar, and donut visualizations across all seven expression categories with filterable metrics.",
    icon: BarChart3,
    accent: "from-amber-500/20 to-orange-500/20 text-amber-300",
  },
  {
    href: "/history",
    title: "Analysis History",
    description:
      "Browse, search, and filter simulated demonstration runs stored persistently in browser localStorage.",
    icon: History,
    accent: "from-pink-500/20 to-rose-500/20 text-pink-300",
  },
  {
    href: "/about",
    title: "About Project",
    description:
      "Explore platform architecture, prototype objectives, frontend technology stack, and future AI roadmap.",
    icon: Info,
    accent: "from-sky-500/20 to-indigo-500/20 text-sky-300",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive UI/UX Prototype • Vercel-Ready Next.js App</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            AI-Powered{" "}
            <span className="bg-gradient-to-r from-violet-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
              Facial Emotion
            </span>{" "}
            Analysis Platform
          </h2>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            A futuristic dark-navy analytics workspace showcasing image upload
            workflows, browser MediaDevices camera preview, seven-category
            interactive Recharts visualizations, and localStorage history
            tracking.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/analysis"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              <ScanFace className="h-4 w-4 text-cyan-400" />
              <span>Try Image Analysis</span>
            </Link>
            <Link
              href="/webcam"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400/40 hover:bg-white/10"
            >
              <Camera className="h-4 w-4 text-violet-400" />
              <span>Live Camera Preview</span>
            </Link>
          </div>
        </div>
      </section>

      <SimulationBanner />

      {/* 7 Emotions Strip */}
      <section className="glass-card rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">
              Seven Simulated Expression Categories
            </h3>
          </div>
          <Link
            href="/analytics"
            className="text-xs font-medium text-cyan-300 hover:text-cyan-200"
          >
            View full analytics &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {EMOTION_LIST.map((emotion) => {
            const meta = EMOTION_META[emotion];
            return (
              <div
                key={emotion}
                className={`rounded-xl border bg-gradient-to-br p-3 ${meta.glowClass}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <span className="text-xs font-semibold text-white">
                    {meta.name}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-300">
                  {meta.valence} Affect
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Module Navigation Grid */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${mod.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-200">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {mod.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                <span>Open Module</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
