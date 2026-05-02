"use client";

import { useState, useEffect } from "react";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  currentKey: string;
}

export default function ApiKeyModal({ isOpen, onClose, onSave, currentKey }: ApiKeyModalProps) {
  const [key, setKey] = useState(currentKey);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setKey(currentKey);
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(key.trim());
    onClose();
  };

  const handleClear = () => {
    setKey("");
    onSave("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-md rounded-2xl border p-6 shadow-2xl"
        style={{ background: "#1a1a24", borderColor: "#2a2a3a" }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">API Settings</h2>
            <p className="text-xs text-[#6b7280] mt-0.5">Connect your fal.ai API key</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6b7280] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs text-purple-300">
            <p className="font-medium mb-1">How to get your API key</p>
            <p className="text-purple-300/70">
              1. Sign up at fal.ai<br />
              2. Go to Dashboard → API Keys<br />
              3. Create a new key and paste it below
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#9ca3af] mb-2">
              fal.ai API Key
            </label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="fal-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full px-3 py-2.5 pr-10 rounded-lg border bg-[#0f0f13] text-sm text-white placeholder-[#4b5563] outline-none transition-colors"
                style={{ borderColor: key ? "#a855f7" : "#2a2a3a" }}
                onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.style.borderColor = key ? "#a855f7" : "#2a2a3a")}
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-white transition-colors cursor-pointer text-xs"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            <p className="text-[10px] text-[#4b5563] mt-1.5">
              Your key is stored locally in your browser and never sent to our servers.
            </p>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          {currentKey && (
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded-lg border border-red-500/20 text-red-400 text-sm hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              Remove Key
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#2a2a3a] text-[#9ca3af] text-sm hover:bg-white/5 transition-colors cursor-pointer ml-auto"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!key.trim()}
            className="px-5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)", color: "white" }}
          >
            Save Key
          </button>
        </div>
      </div>
    </div>
  );
}
