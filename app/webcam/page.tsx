"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Download,
  Image as ImageIcon,
  ShieldAlert,
  Video,
} from "lucide-react";
import { SimulationBanner } from "@/components/SimulationBanner";

type CameraStatus =
  | "idle"
  | "requesting"
  | "active"
  | "stopped"
  | "denied"
  | "unavailable";

const STATUS_CONFIG: Record<
  CameraStatus,
  { label: string; badgeClass: string; detail: string }
> = {
  idle: {
    label: "Idle — Ready to Request",
    badgeClass: "border-slate-400/30 bg-slate-500/15 text-slate-200",
    detail: "Click 'Start Camera' to request browser webcam permission.",
  },
  requesting: {
    label: "Requesting Permission...",
    badgeClass: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    detail: "Waiting for camera permission prompt in your browser.",
  },
  active: {
    label: "Live Stream Active",
    badgeClass: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    detail:
      "Browser MediaDevices stream is active. Video stays strictly local in your browser.",
  },
  stopped: {
    label: "Camera Stopped",
    badgeClass: "border-slate-400/30 bg-slate-500/15 text-slate-300",
    detail: "All media tracks were cleanly stopped and released.",
  },
  denied: {
    label: "Permission Denied",
    badgeClass: "border-rose-400/30 bg-rose-500/15 text-rose-300",
    detail:
      "Camera access was blocked. Allow camera permissions in your browser site settings and retry.",
  },
  unavailable: {
    label: "Camera Unavailable",
    badgeClass: "border-rose-400/30 bg-rose-500/15 text-rose-300",
    detail:
      "No camera device or MediaDevices API was detected in this browser environment.",
  },
};

export default function WebcamPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [status, setStatus] = useState<CameraStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [capturedAt, setCapturedAt] = useState<string | null>(null);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, [stopStream]);

  const handleStartCamera = async () => {
    setErrorMessage(null);

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setStatus("unavailable");
      setErrorMessage(
        "Your browser or insecure context does not expose navigator.mediaDevices.getUserMedia."
      );
      return;
    }

    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {
          // Autoplay promise may resolve automatically via autoPlay attribute
        });
      }
      setStatus("active");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to access webcam.";
      if (
        err instanceof DOMException &&
        (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")
      ) {
        setStatus("denied");
      } else {
        setStatus("unavailable");
      }
      setErrorMessage(message);
    }
  };

  const handleStopCamera = () => {
    stopStream();
    setStatus("stopped");
    setErrorMessage(null);
  };

  const handleCaptureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || status !== "active") return;

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL("image/png");
    setCapturedImage(dataUrl);
    setCapturedAt(
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
  };

  const statusMeta = STATUS_CONFIG[status];

  return (
    <div className="space-y-6">
      <SimulationBanner message="Live Camera Preview uses the browser MediaDevices API exclusively for local webcam streaming and snapshot capture. Real-time facial emotion recognition is intentionally NOT implemented in this frontend-only prototype." />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Live Video Stream Card */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Video className="h-5 w-5 text-cyan-400" />
              <div>
                <h2 className="text-base font-semibold text-white">
                  Browser Webcam Preview
                </h2>
                <p className="text-xs text-slate-400">
                  Hardware preview only — no live AI inference
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${statusMeta.badgeClass}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  status === "active"
                    ? "animate-pulse bg-emerald-400"
                    : status === "requesting"
                    ? "animate-pulse bg-amber-400"
                    : "bg-slate-400"
                }`}
              />
              {statusMeta.label}
            </span>
          </div>

          {/* Video Container */}
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-navy-950">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`h-full w-full object-cover ${
                status === "active" ? "block" : "hidden"
              }`}
            />

            {status !== "active" && (
              <div className="flex max-w-sm flex-col items-center px-6 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/25 to-cyan-500/20 text-cyan-300">
                  <Camera className="h-7 w-7" />
                </div>
                <p className="text-sm font-semibold text-white">
                  {statusMeta.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {statusMeta.detail}
                </p>
              </div>
            )}

            {status === "active" && (
              <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-emerald-400/30 bg-navy-950/80 px-2.5 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                REC PREVIEW • LOCAL ONLY
              </div>
            )}
          </div>

          {errorMessage && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Controls */}
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStartCamera}
              disabled={status === "active" || status === "requesting"}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-electric-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Camera className="h-4 w-4" />
              <span>Start Camera</span>
            </button>

            <button
              type="button"
              onClick={handleStopCamera}
              disabled={status !== "active"}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <CameraOff className="h-4 w-4" />
              <span>Stop Camera</span>
            </button>

            <button
              type="button"
              onClick={handleCaptureImage}
              disabled={status !== "active"}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ImageIcon className="h-4 w-4" />
              <span>Capture Image</span>
            </button>
          </div>
        </div>

        {/* Captured Snapshot Card */}
        <div className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div>
            <h2 className="text-base font-semibold text-white">
              Captured Snapshot
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Frames captured from your local video stream appear below for
              download.
            </p>

            <div className="mt-4 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-navy-950/80">
              {capturedImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={capturedImage}
                  alt="Captured webcam frame"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="px-6 text-center text-xs text-slate-500">
                  No frame captured yet. Start the camera and click
                  &ldquo;Capture Image&rdquo;.
                </div>
              )}
            </div>

            {capturedAt && (
              <p className="mt-3 text-xs text-slate-400">
                Captured at{" "}
                <span className="font-mono text-cyan-300">{capturedAt}</span>{" "}
                (No AI emotion analysis applied)
              </p>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {capturedImage && (
              <a
                href={capturedImage}
                download={`webcam-snapshot-${Date.now()}.png`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>Download Snapshot PNG</span>
              </a>
            )}

            <div className="rounded-xl border border-white/10 bg-navy-950/60 p-3.5 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Privacy Note:</strong> Camera
              frames are processed strictly inside your browser canvas memory
              and are never uploaded to any external server.
            </div>
          </div>

          <canvas ref={canvasRef} className="hidden" />
        </div>
      </div>
    </div>
  );
}
