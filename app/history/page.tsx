"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Download,
  History as HistoryIcon,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import { EMOTION_LIST, INITIAL_HISTORY } from "@/lib/sampleData";
import {
  deleteHistoryRecord,
  loadHistory,
  resetHistoryToSamples,
} from "@/lib/storage";
import { AnalysisRecord, EmotionCategory } from "@/lib/types";
import { SimulationBanner } from "@/components/SimulationBanner";
import { EmotionBadge } from "@/components/EmotionBadge";

type SortMode = "newest" | "confidence" | "faces";

export default function HistoryPage() {
  const [records, setRecords] = useState<AnalysisRecord[]>(INITIAL_HISTORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [emotionFilter, setEmotionFilter] = useState<EmotionCategory | "All">(
    "All"
  );
  const [sortMode, setSortMode] = useState<SortMode>("newest");

  useEffect(() => {
    setRecords(loadHistory());
  }, []);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = records.filter((item) => {
      const matchesEmotion =
        emotionFilter === "All" || item.dominantEmotion === emotionFilter;
      const matchesQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.imageName.toLowerCase().includes(q) ||
        item.dominantEmotion.toLowerCase().includes(q);
      return matchesEmotion && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortMode === "confidence") return b.confidence - a.confidence;
      if (sortMode === "faces") return b.facesDetected - a.facesDetected;
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
  }, [records, searchQuery, emotionFilter, sortMode]);

  const handleDelete = (id: string) => {
    const updated = deleteHistoryRecord(id);
    setRecords(updated);
  };

  const handleReset = () => {
    const reset = resetHistoryToSamples();
    setRecords(reset);
    setSearchQuery("");
    setEmotionFilter("All");
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(filteredRecords, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "simulated-emotion-history.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <SimulationBanner message="History entries are persisted in your browser's localStorage and represent simulated demonstration runs rather than real AI inference logs." />

      {/* Search & Filter Toolbar */}
      <section className="glass-card rounded-2xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Analysis ID, image name, or expression..."
              className="w-full rounded-xl border border-white/10 bg-navy-950/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by expression"
              value={emotionFilter}
              onChange={(e) =>
                setEmotionFilter(e.target.value as EmotionCategory | "All")
              }
              className="rounded-xl border border-white/10 bg-navy-950/80 px-3.5 py-2.5 text-sm text-slate-200 outline-none focus:border-cyan-400/50"
            >
              <option value="All">All Expressions</option>
              {EMOTION_LIST.map((emotion) => (
                <option key={emotion} value={emotion}>
                  {emotion}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort records"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-xl border border-white/10 bg-navy-950/80 px-3.5 py-2.5 text-sm text-slate-200 outline-none focus:border-cyan-400/50"
            >
              <option value="newest">Newest First</option>
              <option value="confidence">Highest Confidence</option>
              <option value="faces">Most Faces</option>
            </select>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-cyan-300" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-500/10 px-3.5 py-2.5 text-xs font-medium text-violet-200 transition hover:bg-violet-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Samples
            </button>
          </div>
        </div>
      </section>

      {/* History Table */}
      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HistoryIcon className="h-4 w-4 text-cyan-400" />
            <h2 className="text-base font-semibold text-white">
              Simulated Analysis Records
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Showing{" "}
            <strong className="text-white">{filteredRecords.length}</strong> of{" "}
            {records.length} entries
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-navy-950/50 py-14 text-center">
            <p className="text-sm font-medium text-slate-300">
              No matching simulated records found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search query or resetting sample data.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                  <th className="pb-3 font-medium">Analysis ID</th>
                  <th className="pb-3 font-medium">Date &amp; Time</th>
                  <th className="pb-3 font-medium">Image Name</th>
                  <th className="pb-3 font-medium">Faces</th>
                  <th className="pb-3 font-medium">Demonstration Expression</th>
                  <th className="pb-3 font-medium">Simulated Confidence</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRecords.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-3.5 font-mono text-xs text-cyan-300">
                      {item.id}
                    </td>
                    <td className="py-3.5 text-xs text-slate-300">
                      {item.displayTime}
                    </td>
                    <td className="py-3.5 font-medium text-white">
                      {item.imageName}
                    </td>
                    <td className="py-3.5 text-slate-300">
                      {item.facesDetected}
                    </td>
                    <td className="py-3.5">
                      <EmotionBadge emotion={item.dominantEmotion} />
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                            style={{ width: `${item.confidence}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-200">
                          {item.confidence.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete ${item.id}`}
                        className="rounded-lg border border-transparent p-1.5 text-slate-400 transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
