"use client";

import { useState } from "react";

interface ResultPreviewProps {
  originalImage: string | null;
  resultImage: string | null;
  isLoading: boolean;
  error: string | null;
  onDownload: () => void;
}

export default function ResultPreview({
  originalImage,
  resultImage,
  isLoading,
  error,
  onDownload,
}: ResultPreviewProps) {
  const [view, setView] = useState<"result" | "original" | "split">("result");

  if (!originalImage && !resultImage) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#9ca3af]">Preview</p>
        {resultImage && !isLoading && (
          <div className="flex items-center gap-1.5">
            {(["result", "original", "split"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className="px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer capitalize"
                style={{
                  background: view === v ? "rgba(168,85,247,0.2)" : "transparent",
                  color: view === v ? "#c084fc" : "#6b7280",
                  border: `1px solid ${view === v ? "rgba(168,85,247,0.3)" : "transparent"}`,
                }}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative rounded-2xl overflow-hidden" style={{ background: "#1a1a24", minHeight: "280px" }}>
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
            <div className="skeleton absolute inset-0" />
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div
                className="w-12 h-12 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin"
              />
              <div className="text-center">
                <p className="text-sm font-medium text-white">Applying your look...</p>
                <p className="text-xs text-[#6b7280] mt-0.5">Nano Banana Pro is working its magic</p>
              </div>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: "rgba(239,68,68,0.1)" }}>
              ⚠️
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-red-400 mb-1">Something went wrong</p>
              <p className="text-xs text-[#6b7280] max-w-xs">{error}</p>
            </div>
          </div>
        )}

        {!isLoading && !error && view === "split" && resultImage && originalImage && (
          <div className="relative w-full" style={{ aspectRatio: "1/1" }}>
            <img src={originalImage} alt="Original" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 50% 0 0)" }}>
              <img src={originalImage} alt="Original" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 0 0 50%)" }}>
              <img src={resultImage} alt="Result" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="absolute inset-y-0 left-1/2 -translate-x-px w-0.5 bg-white/80 z-10" />
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-medium bg-black/50 text-white backdrop-blur-sm">Before</div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-medium bg-black/50 text-white backdrop-blur-sm">After</div>
          </div>
        )}

        {!isLoading && !error && view === "original" && originalImage && (
          <img src={originalImage} alt="Original" className="w-full object-cover max-h-[480px]" style={{ display: "block" }} />
        )}

        {!isLoading && !error && view === "result" && (
          <>
            {resultImage ? (
              <img src={resultImage} alt="Result" className="w-full object-cover max-h-[480px]" style={{ display: "block" }} />
            ) : originalImage ? (
              <div className="relative">
                <img src={originalImage} alt="Original" className="w-full object-cover max-h-[480px] opacity-60" style={{ display: "block" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs text-[#6b7280] bg-[#0f0f13]/80 px-3 py-1.5 rounded-lg">
                    Select a product and click Apply
                  </p>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>

      {resultImage && !isLoading && (
        <button
          onClick={onDownload}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
          style={{ background: "rgba(168,85,247,0.1)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.2)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(168,85,247,0.2)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(168,85,247,0.1)";
          }}
        >
          ↓ Download Look
        </button>
      )}
    </div>
  );
}
