"use client";

import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  Bot,
  Box,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";

/**
 * Displays a realistic main dashboard/ecosystem UI mockup for each project
 * (never an empty login screen). If the user drops a custom screenshot in
 * `public/images/`, we show it cleanly with a fallback to the live dashboard preview.
 */
export function ProjectMockupPreview({ project }: { project: ProjectItem }) {
  const [useFallbackMockup, setUseFallbackMockup] = useState(
    !project.imagePath
  );

  // Automatically displays the user's real screenshot once dropped into public/images/,
  // and cleanly falls back to the bespoke dashboard/ecosystem UI mockup until then.
  const showImageOverlay = Boolean(project.imagePath) && !useFallbackMockup;

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#071024] dark:border-[rgba(56,189,248,0.2)]">
      {showImageOverlay && project.imagePath ? (
        <img
          src={project.imagePath}
          alt={project.title}
          onError={() => setUseFallbackMockup(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <DashboardVisual variant={project.previewVariant} />
      )}

      {/* Top-right Verified Metric Pill */}
      <div className="absolute right-2.5 top-2.5 rounded-full border border-cyanGlow/30 bg-[#060B18]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-cyanGlow backdrop-blur-md">
        {project.badgeMetric}
      </div>
    </div>
  );
}

function DashboardVisual({
  variant,
}: {
  variant: ProjectItem["previewVariant"];
}) {
  switch (variant) {
    case "azaadesigns":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0B1E4A] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-cyanGlow" />
              <span className="font-mono text-[10px] font-bold tracking-wider">
                AZAADESIGNS.ID ECOSYSTEM
              </span>
            </div>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10">
              <p className="font-mono text-[9px] text-slate-400">PRODUCTS</p>
              <p className="font-mono text-sm font-bold text-cyanGlow">10+</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10">
              <p className="font-mono text-[9px] text-slate-400">AI AGENTS</p>
              <p className="font-mono text-sm font-bold text-gold">8 Active</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10">
              <p className="font-mono text-[9px] text-slate-400">SAAS FEE</p>
              <p className="font-mono text-sm font-bold text-emerald-400">Rp0</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-royal/25 px-2.5 py-1.5 text-[10px] ring-1 ring-royal/40">
            <span>Web Services · Affiliate · Gemini Academy</span>
            <span className="font-mono text-cyanGlow">LIVE</span>
          </div>
        </div>
      );

    case "inventory":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0A1936] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Box className="h-3.5 w-3.5 text-cyanGlow" />
              <span className="font-mono text-[10px] font-bold">
                PTCBD · INVENTORY v3.5
              </span>
            </div>
            <span className="font-mono text-[9px] text-emerald-400">
              SYNCED
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { sku: "SKU-4012", name: "Stationery Pack A", qty: "1,240", status: "OK" },
              { sku: "SKU-4088", name: "Daily Essentials B", qty: "860", status: "OK" },
              { sku: "SKU-4105", name: "Warehouse Box C", qty: "510", status: "IN" },
            ].map((row) => (
              <div
                key={row.sku}
                className="flex items-center justify-between rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px]"
              >
                <span className="text-cyanGlow">{row.sku}</span>
                <span className="truncate px-2 text-slate-300">{row.name}</span>
                <span className="font-bold text-white">{row.qty}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>Physical vs System Variance</span>
            <span className="font-mono font-bold text-emerald-400">~0.0%</span>
          </div>
        </div>
      );

    case "presengo":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1C1428] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <CalendarCheck className="h-3.5 w-3.5 text-orange-400" />
              <span className="font-mono text-[10px] font-bold">
                PRESENGO · HR DASHBOARD
              </span>
            </div>
            <span className="font-mono text-[9px] text-orange-300">08:00 WIB</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-emerald-500/15 p-2.5 ring-1 ring-emerald-500/30">
              <p className="font-mono text-[9px] text-emerald-300">CHECKED IN</p>
              <p className="font-mono text-base font-bold text-white">96.4%</p>
            </div>
            <div className="rounded-lg bg-orange-500/15 p-2.5 ring-1 ring-orange-500/30">
              <p className="font-mono text-[9px] text-orange-300">ON-TIME</p>
              <p className="font-mono text-base font-bold text-white">Verified</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] text-slate-300">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>Automated Daily Attendance & Admin Recap</span>
          </div>
        </div>
      );

    case "autocare":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#2A0E17] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-rose-400" />
              <span className="font-mono text-[10px] font-bold">
                AUTOCARE · WORKSHOP OPS
              </span>
            </div>
            <span className="font-mono text-[9px] text-rose-300">REST API</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-md bg-white/5 px-2.5 py-1.5 text-[10px]">
              <span className="font-semibold">Bay 01 · Periodic Service</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
                IN PROGRESS
              </span>
            </div>
            <div className="flex items-center justify-between rounded-md bg-white/5 px-2.5 py-1.5 text-[10px]">
              <span className="font-semibold">Bay 02 · Brake & Oil Check</span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                READY
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>Customer Service History</span>
            <span className="text-white">Full-Stack MySQL</span>
          </div>
        </div>
      );

    case "word-ai":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#081F3D] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Bot className="h-3.5 w-3.5 text-cyanGlow" />
              <span className="font-mono text-[10px] font-bold">
                WORD ANIMATIONS + 8 AI AGENTS
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-1.5">
            {["Trigger", "Gemini API", "n8n Flow", "Publish"].map((step, i) => (
              <div
                key={step}
                className="flex-1 rounded-lg bg-royal/20 p-2 text-center ring-1 ring-cyanGlow/25"
              >
                <p className="font-mono text-[9px] text-cyanGlow">0{i + 1}</p>
                <p className="mt-0.5 text-[10px] font-semibold">{step}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 px-2.5 py-1.5 font-mono text-[10px] text-emerald-300 ring-1 ring-emerald-500/25">
            <span>Pipeline Efficiency Gain</span>
            <span className="font-bold">-60%+ Turnaround</span>
          </div>
        </div>
      );

    case "shopee":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1F170A] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5 text-gold" />
              <span className="font-mono text-[10px] font-bold">
                AFFILIATE PAYOUT LEDGER
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-3 ring-1 ring-gold/25">
            <p className="font-mono text-[9px] uppercase text-slate-400">
              Total Verified Commission Paid
            </p>
            <p className="mt-0.5 font-mono text-lg font-extrabold text-gold">
              Rp31.323.769
            </p>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
            <span>4+ Years Organic Traffic</span>
            <span className="text-emerald-400">0 Paid Ads</span>
          </div>
        </div>
      );

    case "gemini-pkm":
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0B2344] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-cyanGlow" />
              <span className="font-mono text-[10px] font-bold">
                GEMINI ACADEMY & PKM
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
              <p className="font-mono text-base font-bold text-cyanGlow">50+</p>
              <p className="text-[10px] text-slate-300">SMK Students Trained</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
              <p className="font-mono text-base font-bold text-gold">10+</p>
              <p className="text-[10px] text-slate-300">SME Prototypes</p>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
            <span>Aksi Kita Journal (2026)</span>
            <span className="text-cyanGlow">SINTA 6810439</span>
          </div>
        </div>
      );

    case "founder-hub":
    default:
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0D1E3D] via-[#0E172A] to-[#060B18] p-3.5 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-cyanGlow" />
              <span className="font-mono text-[10px] font-bold">
                FOUNDER OS & SEMA HUB
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/5 p-2 text-center ring-1 ring-white/10">
              <Sparkles className="mx-auto mb-1 h-3.5 w-3.5 text-cyanGlow" />
              <p className="text-[9px] text-slate-300">Schedules</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2 text-center ring-1 ring-white/10">
              <Layers className="mx-auto mb-1 h-3.5 w-3.5 text-royal" />
              <p className="text-[9px] text-slate-300">Projects</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2 text-center ring-1 ring-white/10">
              <BarChart3 className="mx-auto mb-1 h-3.5 w-3.5 text-gold" />
              <p className="text-[9px] text-slate-300">Cashflow</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 font-mono text-[10px] text-slate-300">
            <span>SEMA STTI Sony Sugema Hub</span>
            <span className="text-emerald-400">100% Unified</span>
          </div>
        </div>
      );
  }
}
