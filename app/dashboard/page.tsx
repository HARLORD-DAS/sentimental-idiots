"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Clock,
  Frown,
  Meh,
  Smile,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  EMOTION_LIST,
  EMOTION_META,
  INITIAL_HISTORY,
  WEEKLY_ANALYSIS_DATA,
} from "@/lib/sampleData";
import { loadHistory } from "@/lib/storage";
import { AnalysisRecord, EmotionCategory } from "@/lib/types";
import { SimulationBanner } from "@/components/SimulationBanner";
import { EmotionBadge } from "@/components/EmotionBadge";

export default function DashboardPage() {
  const [history, setHistory] = useState<AnalysisRecord[]>(INITIAL_HISTORY);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setHistory(loadHistory());
  }, []);

  const stats = useMemo(() => {
    const counts: Record<EmotionCategory, number> = {
      Happy: EMOTION_META.Happy.baseCount,
      Sad: EMOTION_META.Sad.baseCount,
      Angry: EMOTION_META.Angry.baseCount,
      Fear: EMOTION_META.Fear.baseCount,
      Surprise: EMOTION_META.Surprise.baseCount,
      Disgust: EMOTION_META.Disgust.baseCount,
      Neutral: EMOTION_META.Neutral.baseCount,
    };

    // Add incremental faces from user-created records beyond initial sample set
    const initialIds = new Set(INITIAL_HISTORY.map((item) => item.id));
    let extraFaces = 0;
    for (const item of history) {
      if (!initialIds.has(item.id)) {
        counts[item.dominantEmotion] += item.facesDetected;
        extraFaces += item.facesDetected;
      }
    }

    const totalFaces =
      EMOTION_LIST.reduce((acc, e) => acc + EMOTION_META[e].baseCount, 0) +
      extraFaces;

    const pct = (emotion: EmotionCategory) =>
      ((counts[emotion] / Math.max(1, totalFaces)) * 100).toFixed(1);

    const distribution = EMOTION_LIST.map((emotion) => ({
      name: emotion,
      value: counts[emotion],
      color: EMOTION_META[emotion].color,
      percentage: Number(pct(emotion)),
    }));

    return {
      totalFaces,
      happyPct: pct("Happy"),
      sadPct: pct("Sad"),
      neutralPct: pct("Neutral"),
      distribution,
    };
  }, [history]);

  const kpiCards = [
    {
      label: "Total Faces Analyzed",
      value: stats.totalFaces.toLocaleString(),
      sub: "Simulated cumulative dataset",
      icon: Users,
      gradient: "from-violet-600/25 to-indigo-600/15 text-violet-300",
    },
    {
      label: "Happy Expressions",
      value: `${stats.happyPct}%`,
      sub: "Simulated positive affect share",
      icon: Smile,
      gradient: "from-emerald-500/25 to-cyan-500/15 text-emerald-300",
    },
    {
      label: "Sad Expressions",
      value: `${stats.sadPct}%`,
      sub: "Simulated melancholy share",
      icon: Frown,
      gradient: "from-blue-500/25 to-indigo-500/15 text-blue-300",
    },
    {
      label: "Neutral Expressions",
      value: `${stats.neutralPct}%`,
      sub: "Simulated baseline share",
      icon: Meh,
      gradient: "from-slate-500/25 to-sky-500/15 text-slate-200",
    },
  ];

  return (
    <div className="space-y-6">
      <SimulationBanner />

      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="glass-card glass-card-hover rounded-2xl p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-white">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-400">{card.sub}</p>
            </div>
          );
        })}
      </section>

      {/* Charts Grid */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Emotion Distribution Pie Chart */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Emotion Distribution
              </h2>
              <p className="text-xs text-slate-400">
                Simulated breakdown across 7 categories
              </p>
            </div>
            <Link
              href="/analytics"
              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
            >
              Details <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.distribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={45}
                    paddingAngle={3}
                    stroke="rgba(5,8,22,0.8)"
                    strokeWidth={2}
                  >
                    {stats.distribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1126",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                      color: "#F8FAFC",
                      fontSize: "12px",
                    }}
                    formatter={(value: number, name: string) => [
                      `${value} faces (Simulated)`,
                      name,
                    ]}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", color: "#CBD5E1" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                Loading interactive chart...
              </div>
            )}
          </div>
        </div>

        {/* Weekly Analysis Bar Chart */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Weekly Analysis Volume
              </h2>
              <p className="text-xs text-slate-400">
                Simulated 7-day face detections by expression group
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
              <Activity className="h-3 w-3" /> Last 7 Days
            </span>
          </div>

          <div className="h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_ANALYSIS_DATA}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.12)"
                  />
                  <XAxis
                    dataKey="day"
                    stroke="#94A3B8"
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1126",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                      color: "#F8FAFC",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="happy"
                    name="Happy"
                    fill="#34D399"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="neutral"
                    name="Neutral"
                    fill="#38BDF8"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="sad"
                    name="Sad"
                    fill="#8B5CF6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                Loading interactive chart...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-violet-400" />
            <div>
              <h2 className="text-base font-semibold text-white">
                Recent Simulated Activity
              </h2>
              <p className="text-xs text-slate-400">
                Synced with localStorage prototype history
              </p>
            </div>
          </div>
          <Link
            href="/history"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
          >
            View All History
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                <th className="pb-3 font-medium">Analysis ID</th>
                <th className="pb-3 font-medium">Image Name</th>
                <th className="pb-3 font-medium">Faces</th>
                <th className="pb-3 font-medium">Demonstration Expression</th>
                <th className="pb-3 font-medium">Simulated Confidence</th>
                <th className="pb-3 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {history.slice(0, 5).map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  <td className="py-3.5 font-mono text-xs text-cyan-300">
                    {item.id}
                  </td>
                  <td className="py-3.5 font-medium text-slate-100">
                    {item.imageName}
                  </td>
                  <td className="py-3.5 text-slate-300">
                    {item.facesDetected}
                  </td>
                  <td className="py-3.5">
                    <EmotionBadge emotion={item.dominantEmotion} />
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-200">
                        {item.confidence.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 text-xs text-slate-400">
                    {item.displayTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
