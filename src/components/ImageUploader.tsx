"use client";

import { useRef, useState, useCallback } from "react";

interface ImageUploaderProps {
  onImageSelect: (file: File, dataUrl: string) => void;
  currentImage: string | null;
  onClear: () => void;
}

export default function ImageUploader({ onImageSelect, currentImage, onClear }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelect(file, e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  if (currentImage) {
    return (
      <div className="relative group rounded-2xl overflow-hidden" style={{ background: "#1a1a24" }}>
        <img
          src={currentImage}
          alt="Uploaded face"
          className="w-full h-full object-cover max-h-[480px]"
          style={{ display: "block" }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/30 transition-colors cursor-pointer"
          >
            Change Photo
          </button>
          <button
            onClick={onClear}
            className="px-4 py-2 rounded-lg bg-red-500/70 backdrop-blur-sm text-white text-sm font-medium hover:bg-red-500/90 transition-colors cursor-pointer"
          >
            Remove
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => fileInputRef.current?.click()}
      className="relative rounded-2xl border-2 border-dashed cursor-pointer transition-all flex flex-col items-center justify-center gap-4 p-10 min-h-[320px]"
      style={{
        borderColor: isDragging ? "#a855f7" : "#2a2a3a",
        background: isDragging ? "rgba(168,85,247,0.05)" : "#1a1a24",
      }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-transform"
        style={{
          background: isDragging ? "rgba(168,85,247,0.2)" : "rgba(42,42,58,0.8)",
          transform: isDragging ? "scale(1.1)" : "scale(1)",
        }}
      >
        📸
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-white mb-1">
          {isDragging ? "Drop your photo here" : "Upload a photo of your face"}
        </p>
        <p className="text-xs text-[#6b7280]">
          Drag & drop or click to browse · JPG, PNG, WEBP
        </p>
      </div>
      <div className="flex gap-2 text-[10px] text-[#4b5563]">
        <span className="px-2 py-1 rounded bg-[#0f0f13]">Front-facing</span>
        <span className="px-2 py-1 rounded bg-[#0f0f13]">Good lighting</span>
        <span className="px-2 py-1 rounded bg-[#0f0f13]">Minimal makeup</span>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  );
}
