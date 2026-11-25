"use client";

import type { PreviewKind } from "@/lib/projects";

interface ProjectPreviewProps {
  kind: PreviewKind;
  compact?: boolean;
}

/**
 * Code-built miniature architectural preview for each shelf niche,
 * replacing generic emoji icons with domain-authentic UI artifacts.
 */
export function ProjectPreview({ kind, compact = true }: ProjectPreviewProps) {
  const height = compact ? "h-24" : "h-36";

  if (kind === "mobile") {
    return (
      <div
        className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#7a8296]">
          <span className="flex items-center gap-1.5 text-[#a3a9b8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" />
            Agora RTC
          </span>
          <span className="tabular-nums">24 ms</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 rounded-lg border border-[#eef0f5]/[0.07] bg-[#1a1e28]/70 px-2 flex items-center justify-between">
            <span className="h-2 w-8 rounded-sm bg-[#eef0f5]/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
          </div>
          <div className="h-9 rounded-lg border border-[#eef0f5]/[0.07] bg-[#1a1e28]/70 px-2 flex items-center justify-between">
            <span className="h-2 w-6 rounded-sm bg-[#eef0f5]/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#7a8296]" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "backend") {
    return (
      <div
        className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 font-mono text-[11px] flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[#7a8296]">
          <span>api.railway</span>
          <span className="tabular-nums text-[#4cc38a]">200 OK</span>
        </div>
        <div className="space-y-1 text-[#a3a9b8]">
          <div className="flex justify-between tabular-nums">
            <span className="text-[#7a8296]">POST /v1/auth</span>
            <span>14 ms</span>
          </div>
          <div className="flex justify-between tabular-nums">
            <span className="text-[#7a8296]">WSS /stream</span>
            <span className="text-[#60a5fa]">open</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ios") {
    return (
      <div
        className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#7a8296]">
          <span>SwiftUI · iOS 18</span>
          <span className="text-[#4cc38a]">App Store</span>
        </div>
        <div className="rounded-lg border border-[#eef0f5]/[0.08] bg-[#1a1e28]/80 px-3 py-2 flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-2 w-16 rounded-sm bg-[#eef0f5]/25" />
            <div className="h-1.5 w-10 rounded-sm bg-[#7a8296]/40" />
          </div>
          <span className="text-[11px] font-mono tabular-nums text-[#60a5fa]">
            v2.4
          </span>
        </div>
      </div>
    );
  }

  if (kind === "pm") {
    return (
      <div
        className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#7a8296]">
          <span>Sprint 04</span>
          <span className="tabular-nums text-[#eef0f5]">100%</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Spec", "Build", "Ship"].map((col, i) => (
            <div
              key={col}
              className="rounded-md border border-[#eef0f5]/[0.07] bg-[#1a1e28]/60 p-1.5"
            >
              <div className="text-[10px] font-mono text-[#7a8296] mb-1">
                {col}
              </div>
              <div
                className={`h-1 rounded-sm ${
                  i === 2 ? "bg-[#60a5fa]" : "bg-[#eef0f5]/25"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "design") {
    return (
      <div
        className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#7a8296]">
          <span>Figma tokens</span>
          <span className="tabular-nums">4px grid</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg border border-[#eef0f5]/20 bg-[#1a1e28]" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-2/3 rounded-sm bg-[#eef0f5]/25" />
            <div className="flex gap-1.5">
              <span className="h-2 w-6 rounded-sm bg-[#60a5fa]" />
              <span className="h-2 w-6 rounded-sm bg-[#eef0f5]/20" />
              <span className="h-2 w-6 rounded-sm bg-[#7a8296]/30" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${height} w-full rounded-xl border border-[#eef0f5]/[0.08] bg-[#0b0d14]/80 p-3 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-[#7a8296]">
        <span>End-to-end</span>
        <span className="text-[#4cc38a]">CI/CD</span>
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#a3a9b8]">
        <span className="px-2 py-1 rounded-md border border-[#eef0f5]/[0.08] bg-[#1a1e28]/70">
          Client
        </span>
        <span className="flex-1 h-px bg-[#eef0f5]/15" />
        <span className="px-2 py-1 rounded-md border border-[#60a5fa]/35 bg-[#1a1e28]/90 text-[#eef0f5]">
          API
        </span>
        <span className="flex-1 h-px bg-[#eef0f5]/15" />
        <span className="px-2 py-1 rounded-md border border-[#eef0f5]/[0.08] bg-[#1a1e28]/70">
          DB
        </span>
      </div>
    </div>
  );
}
