"use client";

interface HeaderProps {
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

export default function Header({ hasApiKey, onOpenSettings }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a3a] bg-[#0f0f13]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
          G
        </div>
        <div>
          <h1 className="text-base font-semibold text-white leading-none">GlowAI</h1>
          <p className="text-[10px] text-[#6b7280] leading-none mt-0.5">AI Makeup & Skincare Try-On</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#6b7280]">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Powered by Nano Banana Pro
        </div>
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer"
          style={{
            borderColor: hasApiKey ? "rgba(74,222,128,0.3)" : "rgba(192,132,252,0.3)",
            color: hasApiKey ? "#4ade80" : "#c084fc",
            background: hasApiKey ? "rgba(74,222,128,0.05)" : "rgba(192,132,252,0.05)",
          }}
        >
          <span>{hasApiKey ? "✓" : "⚙"}</span>
          {hasApiKey ? "API Connected" : "Add API Key"}
        </button>
      </div>
    </header>
  );
}
