"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Camera,
  History,
  Home,
  Info,
  LayoutDashboard,
  Menu,
  ScanFace,
  Sparkles,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analysis", label: "Facial Analysis", icon: ScanFace },
  { href: "/webcam", label: "Live Camera", icon: Camera },
  { href: "/analytics", label: "Emotion Analytics", icon: BarChart3 },
  { href: "/history", label: "Analysis History", icon: History },
  { href: "/about", label: "About Project", icon: Info },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div className="space-y-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-105">
            <ScanFace className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="bg-gradient-to-r from-white via-sky-200 to-violet-300 bg-clip-text text-base font-bold tracking-tight text-transparent">
              SentimentalVision
            </p>
            <p className="text-[11px] font-medium uppercase tracking-widest text-cyan-400/90">
              Emotion UI Suite
            </p>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="space-y-1.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "border border-cyan-400/30 bg-gradient-to-r from-violet-600/25 via-indigo-600/20 to-cyan-500/20 text-white shadow-md shadow-indigo-950/50"
                    : "border border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    active
                      ? "text-cyan-300"
                      : "text-slate-400 group-hover:text-violet-300"
                  }`}
                />
                <span>{item.label}</span>
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Prototype Footer Card */}
      <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/60 to-slate-900/80 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white">
            Frontend Prototype
          </span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-400">
          All detections &amp; confidence metrics are simulated locally for UI
          demonstration.
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          LocalStorage Sync Active
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-100">
      {/* Ambient background gradients & grid */}
      <div className="pointer-events-none fixed inset-0 cyber-grid opacity-70" />
      <div className="pointer-events-none fixed inset-0 bg-hero-glow" />

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-navy-900/75 backdrop-blur-2xl lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-navy-900/95 backdrop-blur-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-4 top-4 rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-navy-950/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  AI Facial Emotion Platform
                </p>
                <h1 className="text-base font-semibold text-white sm:text-lg">
                  {currentNav.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200 sm:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Simulated Demo Mode
              </span>
              <Link
                href="/analysis"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-electric-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 sm:text-sm"
              >
                <ScanFace className="h-4 w-4" />
                <span>Analyze Image</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
