"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, Filter, Layers, PieChart as PieIcon } from "lucide-react";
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
import { EMOTION_LIST, EMOTION_META } from "@/lib/sampleData";
import { EmotionCategory, ValenceGroup } from "@/lib/types";
import { SimulationBanner } from "@/components/SimulationBanner";

type TimeWindow = "7d" | "30d" | "all";
type MetricMode = "count" | "percentage";

const WINDOW_MULTIPLIER: Record<TimeWindow, number> = {
  "7d": 0.28,
  "30d": 0.68,
  all: 1,
};

const VALENCE_COLORS: Record<ValenceGroup, string> = {
  Positive: "#34D399",
  Neutral: "#38BDF8",
  Negative: "#A855F7",
};

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("all");
  const [metricMode, setMetricMode] = useState<MetricMode>("count");
  const [selectedEmotion, setSelectedEmotion] =
    useState<EmotionCategory | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const emotionRows = useMemo(() => {
    const mult = WINDOW_MULTIPLIER[timeWindow];
    const scaled = EMOTION_LIST.map((emotion) => {
      const meta = EMOTION_META[emotion];
      const count = Math.round(meta.baseCount * mult);
      return {
        emotion,
        count,
        color: meta.color,
        valence: meta.valence,
        trendDelta: meta.trendDelta,
        description: meta.description,
      };
    });

    const total = scaled.reduce((sum, item) => sum + item.count, 0);

    return scaled.map((item) => ({
      ...item,
      percentage: Number(((item.count / Math.max(1, total)) * 100).toFixed(1)),
    }));
  }, [timeWindow]);

  const valenceData = useMemo(() => {
    const groups: Record<ValenceGroup, number> = {
      Positive: 0,
      Neutral: 0,
      Negative: 0,
    };
    for (const row of emotionRows) {
      groups[row.valence] += row.count;
    }
    return (["Positive", "Neutral", "Negative"] as ValenceGroup[]).map(
      (group) => ({
        name: group,
        value: groups[group],
        color: VALENCE_COLORS[group],
      })
    );
  }, [emotionRows]);

  return (
    <div className="space-y-6">
      <SimulationBanner message="All seven-category emotion distributions, valence donut metrics, and interactive bar comparisons represent simulated demonstration datasets." />

      {/* Interactive Filter Controls */}
      <section className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 sm:px-6">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <Filter className="h-4 w-4 text-cyan-400" />
          <span>Interactive Analytics Controls</span>
          {selectedEmotion && (
            <button
              type="button"
              onClick={() => setSelectedEmotion(null)}
              className="ml-2 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-xs text-cyan-200 hover:bg-cyan-500/25"
            >
              Highlight: {selectedEmotion} &times;
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Time Window */}
          <div className="flex rounded-xl border border-white/10 bg-navy-950/70 p-1 text-xs">
            {(
              [
                { id: "7d", label: "7 Days" },
                { id: "30d", label: "30 Days" },
                { id: "all", label: "All Time" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTimeWindow(opt.id)}
                className={`rounded-lg px-3 py-1.5 font-medium transition ${
                  timeWindow === opt.id
                    ? "bg-gradient-to-r from-violet-600 to-electric-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Metric Toggle */}
          <div className="flex rounded-xl border border-white/10 bg-navy-950/70 p-1 text-xs">
            {(
              [
                { id: "count", label: "Face Count" },
                { id: "percentage", label: "Percentage %" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMetricMode(opt.id)}
                className={`rounded-lg px-3 py-1.5 font-medium transition ${
                  metricMode === opt.id
                    ? "bg-cyan-500/25 text-cyan-200"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Expression Percentage Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {emotionRows.map((row) => {
          const isSelected = selectedEmotion === row.emotion;
          return (
            <button
              key={row.emotion}
              type="button"
              onClick={() =>
                setSelectedEmotion(isSelected ? null : row.emotion)
              }
              className={`glass-card glass-card-hover rounded-2xl p-4 text-left transition ${
                isSelected ? "ring-2 ring-cyan-400" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">
                  {row.emotion}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: row.color }}
                />
              </div>
              <p className="mt-2 text-2xl font-bold text-white">
                {row.percentage}%
              </p>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>{row.count} faces</span>
                <span className="text-cyan-300">{row.trendDelta}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Charts: Pie, Bar, Donut */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Pie Chart */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center gap-2">
            <PieIcon className="h-4 w-4 text-violet-400" />
            <div>
              <h2 className="text-base font-semibold text-white">
                7-Category Pie Distribution
              </h2>
              <p className="text-xs text-slate-400">
                Interactive simulated expression proportions
              </p>
            </div>
          </div>

          <div className="h-80 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={emotionRows}
                    dataKey={metricMode === "count" ? "count" : "percentage"}
                    nameKey="emotion"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    stroke="#050816"
                    strokeWidth={2}
                  >
                    {emotionRows.map((entry) => (
                      <Cell
                        key={entry.emotion}
                        fill={entry.color}
                        fillOpacity={
                          !selectedEmotion || selectedEmotion === entry.emotion
                            ? 1
                            : 0.25
                        }
                      />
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
                    formatter={(val: number, name: string) => [
                      metricMode === "count"
                        ? `${val} faces (Simulated)`
                        : `${val}% (Simulated)`,
                      name,
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                Loading pie chart...
              </div>
            )}
          </div>
        </div>

        {/* Donut Chart (Valence Breakdown) */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-4 w-4 text-cyan-400" />
            <div>
              <h2 className="text-base font-semibold text-white">
                Valence Donut Breakdown
              </h2>
              <p className="text-xs text-slate-400">
                Simulated Positive vs. Neutral vs. Negative grouping
              </p>
            </div>
          </div>

          <div className="h-80 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={valenceData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={105}
                    paddingAngle={4}
                    stroke="#050816"
                    strokeWidth={2}
                  >
                    {valenceData.map((entry) => (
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
                    formatter={(val: number, name: string) => [
                      `${val} simulated detections`,
                      `${name} Affect`,
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                Loading donut chart...
              </div>
            )}
          </div>
        </div>

        {/* Bar Chart (All 7 Emotions Comparison) */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-12">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-emerald-400" />
            <div>
              <h2 className="text-base font-semibold text-white">
                Expression Category Bar Comparison
              </h2>
              <p className="text-xs text-slate-400">
                Comparing simulated{" "}
                {metricMode === "count" ? "face counts" : "percentage share"}{" "}
                across all seven categories
              </p>
            </div>
          </div>

          <div className="h-80 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={emotionRows}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.12)"
                  />
                  <XAxis
                    dataKey="emotion"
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
                    formatter={(val: number) => [
                      metricMode === "count"
                        ? `${val} faces (Simulated)`
                        : `${val}% (Simulated)`,
                      "Volume",
                    ]}
                  />
                  <Bar
                    dataKey={metricMode === "count" ? "count" : "percentage"}
                    radius={[8, 8, 0, 0]}
                  >
                    {emotionRows.map((entry) => (
                      <Cell
                        key={entry.emotion}
                        fill={entry.color}
                        fillOpacity={
                          !selectedEmotion || selectedEmotion === entry.emotion
                            ? 1
                            : 0.25
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                Loading bar chart...
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
