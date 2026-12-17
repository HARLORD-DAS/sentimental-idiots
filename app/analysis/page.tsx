"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  RotateCcw,
  ScanFace,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import {
  EMOTION_META,
  SAMPLE_IMAGES,
  createSimulatedAnalysis,
} from "@/lib/sampleData";
import { addHistoryRecord } from "@/lib/storage";
import { AnalysisRecord, EmotionCategory } from "@/lib/types";
import { SimulationBanner } from "@/components/SimulationBanner";
import { EmotionBadge } from "@/components/EmotionBadge";

export default function FacialAnalysisPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(
    SAMPLE_IMAGES[0].src
  );
  const [imageName, setImageName] = useState<string>(SAMPLE_IMAGES[0].fileName);
  const [presetEmotion, setPresetEmotion] = useState<
    EmotionCategory | undefined
  >(SAMPLE_IMAGES[0].presetEmotion);
  const [presetFaces, setPresetFaces] = useState<number | undefined>(
    SAMPLE_IMAGES[0].presetFaces
  );
  const [sourceType, setSourceType] = useState<"Sample" | "Upload">("Sample");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelected = (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, WEBP, or SVG).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
        setImageName(file.name);
        setPresetEmotion(undefined);
        setPresetFaces(undefined);
        setSourceType("Upload");
        setResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
  };

  const handleSelectSample = (sampleId: string) => {
    const sample = SAMPLE_IMAGES.find((s) => s.id === sampleId);
    if (!sample) return;
    setError(null);
    setPreviewUrl(sample.src);
    setImageName(sample.fileName);
    setPresetEmotion(sample.presetEmotion);
    setPresetFaces(sample.presetFaces);
    setSourceType("Sample");
    setResult(null);
  };

  const handleAnalyze = () => {
    if (!previewUrl) {
      setError("Upload an image or choose a sample portrait before analyzing.");
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    setResult(null);

    window.setTimeout(() => {
      const simulated = createSimulatedAnalysis({
        imageName,
        presetEmotion,
        presetFaces,
        source: sourceType,
      });
      addHistoryRecord(simulated);
      setResult(simulated);
      setIsAnalyzing(false);
    }, 850);
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setImageName("");
    setPresetEmotion(undefined);
    setPresetFaces(undefined);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <SimulationBanner message="Clicking 'Analyze Expression' runs a client-side UI simulation and generates deterministic demonstration scores saved to your browser's localStorage. No real computer vision or AI model inference is performed." />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Upload, Preview, Controls, Samples */}
        <div className="space-y-6 lg:col-span-6">
          {/* Drag-and-drop Upload Zone */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-base font-semibold text-white">
              Upload Facial Image
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Drag and drop an image file or browse locally to preview and run a
              simulated demonstration.
            </p>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  fileInputRef.current?.click();
                }
              }}
              className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                isDragging
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-white/15 bg-navy-950/50 hover:border-violet-400/50 hover:bg-white/[0.03]"
              }`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-cyan-500/25 text-cyan-300">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-white">
                Drop image here or{" "}
                <span className="text-cyan-300 underline">browse files</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                PNG, JPG, WEBP, or SVG • Processed strictly inside your browser
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelected(file);
                }}
              />
            </div>

            {error && (
              <p className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}

            {/* Image Preview */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Preview:{" "}
                  <strong className="text-slate-200">
                    {imageName || "No image selected"}
                  </strong>
                </span>
                {sourceType && previewUrl && (
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-cyan-300">
                    {sourceType}
                  </span>
                )}
              </div>

              <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-navy-950/90">
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt={imageName || "Selected facial preview"}
                      className="h-full w-full object-contain p-2"
                    />
                    {isAnalyzing && (
                      <div className="pointer-events-none absolute inset-0 bg-cyan-500/5">
                        <div className="animate-scan-line absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_16px_#38bdf8]" />
                      </div>
                    )}
                    {result && !isAnalyzing && (
                      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-cyan-400/40 bg-navy-950/85 px-2.5 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                        Simulated Detection: {result.dominantEmotion} (
                        {result.confidence.toFixed(1)}%)
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <ImagePlus className="h-8 w-8" />
                    <span className="text-xs">
                      Select a sample image or upload a file
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !previewUrl}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Simulating Scan...</span>
                  </>
                ) : (
                  <>
                    <ScanFace className="h-4 w-4" />
                    <span>Analyze Expression</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={isAnalyzing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Sample Images */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white">
              Quick Sample Portraits
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Choose a local sample portrait to test the simulated facial
              analysis workflow immediately.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SAMPLE_IMAGES.map((sample) => {
                const selected = previewUrl === sample.src;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample.id)}
                    className={`group overflow-hidden rounded-xl border p-2 text-left transition ${
                      selected
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-white/10 bg-navy-950/60 hover:border-violet-400/40"
                    }`}
                  >
                    <div className="aspect-square overflow-hidden rounded-lg bg-navy-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sample.src}
                        alt={sample.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-white">
                      {sample.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {sample.presetEmotion}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Simulated Expression Results & Confidence Visualization */}
        <div className="space-y-6 lg:col-span-6">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-white">
                Simulated Expression Results
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
                <Sparkles className="h-3 w-3" />
                Simulated Demonstration Output
              </span>
            </div>

            {!result && !isAnalyzing && (
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-navy-950/40 px-6 py-16 text-center">
                <ScanFace className="h-10 w-10 text-violet-400/70" />
                <p className="mt-3 text-sm font-medium text-slate-200">
                  Ready for Simulated Analysis
                </p>
                <p className="mt-1 max-w-sm text-xs text-slate-400">
                  Click &ldquo;Analyze Expression&rdquo; to generate a simulated
                  seven-emotion confidence breakdown and record it in history.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-cyan-500/20 bg-navy-950/50 px-6 py-16 text-center">
                <Loader2 className="h-9 w-9 animate-spin text-cyan-400" />
                <p className="mt-3 text-sm font-semibold text-white">
                  Generating Simulated Demonstration Metrics...
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Calculating placeholder confidence distribution across 7
                  classes
                </p>
              </div>
            )}

            {result && !isAnalyzing && (
              <div className="mt-5 space-y-6">
                {/* Summary Header */}
                <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-violet-600/15 via-indigo-600/10 to-cyan-500/15 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Dominant Demonstration Expression
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-2xl font-bold text-white">
                          {result.dominantEmotion}
                        </span>
                        <EmotionBadge
                          emotion={result.dominantEmotion}
                          size="md"
                        />
                      </div>
                      <p className="mt-2 text-xs text-slate-300">
                        {EMOTION_META[result.dominantEmotion].description}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-400">
                        Simulated Confidence
                      </p>
                      <p className="text-3xl font-bold text-cyan-300">
                        {result.confidence.toFixed(1)}%
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Simulated Faces:{" "}
                        <span className="font-semibold text-white">
                          {result.facesDetected}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Confidence Score Bars */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      Confidence Score Distribution (Simulated)
                    </h3>
                    <span className="font-mono text-xs text-slate-400">
                      ID: {result.id}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {result.scores.map((item) => {
                      const meta = EMOTION_META[item.emotion];
                      return (
                        <div key={item.emotion} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 font-medium text-slate-200">
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: meta.color }}
                              />
                              {item.emotion}
                            </span>
                            <span className="font-mono text-slate-300">
                              {item.confidence.toFixed(1)}%
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${item.confidence}%`,
                                backgroundColor: meta.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Saved notice */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Saved to localStorage prototype history ({result.id})
                  </span>
                  <Link
                    href="/history"
                    className="font-semibold text-white underline hover:text-cyan-200"
                  >
                    Inspect in History &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
