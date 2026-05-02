"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import ApiKeyModal from "@/components/ApiKeyModal";
import ImageUploader from "@/components/ImageUploader";
import ProductPanel from "@/components/ProductPanel";
import ResultPreview from "@/components/ResultPreview";
import { Product, ColorSwatch } from "@/lib/products";

const API_KEY_STORAGE = "glowai_fal_api_key";

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorSwatch | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(API_KEY_STORAGE);
    if (stored) setApiKey(stored);
  }, []);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem(API_KEY_STORAGE, key);
    } else {
      localStorage.removeItem(API_KEY_STORAGE);
    }
  };

  const handleImageSelect = useCallback((file: File, dataUrl: string) => {
    setUploadedImage(dataUrl);
    setResultImage(null);
    setError(null);
    void file;
  }, []);

  const handleClearImage = useCallback(() => {
    setUploadedImage(null);
    setResultImage(null);
    setError(null);
    setSelectedProduct(null);
    setSelectedColor(null);
  }, []);

  const handleApply = async () => {
    if (!uploadedImage) {
      setError("Please upload a photo first.");
      return;
    }
    if (!selectedProduct) {
      setError("Please select a product.");
      return;
    }
    if (!apiKey) {
      setIsModalOpen(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const prompt = selectedProduct.prompt(selectedColor?.name);

      const res = await fetch("/api/tryon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: uploadedImage,
          prompt,
          apiKey,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setResultImage(data.resultUrl);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const a = document.createElement("a");
    a.href = resultImage;
    a.download = `glowai-${selectedProduct?.name.toLowerCase().replace(/\s+/g, "-") ?? "look"}.jpg`;
    a.target = "_blank";
    a.click();
  };

  const canApply = !!uploadedImage && !!selectedProduct && !isLoading;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0f0f13" }}>
      <Header hasApiKey={!!apiKey} onOpenSettings={() => setIsModalOpen(true)} />

      <ApiKeyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveApiKey}
        currentKey={apiKey}
      />

      <main className="flex-1 flex flex-col">
        {/* Hero banner */}
        <div className="px-6 pt-8 pb-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Try on any look{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #c084fc, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              instantly
            </span>
          </h2>
          <p className="text-sm text-[#6b7280] max-w-sm mx-auto">
            Upload your photo, choose a product, and see the result powered by Nano Banana Pro AI.
          </p>
        </div>

        {/* Main layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 px-4 sm:px-6 pb-8 max-w-6xl mx-auto w-full">
          {/* Left: Image + result */}
          <div className="flex flex-col gap-4">
            <ImageUploader
              onImageSelect={handleImageSelect}
              currentImage={uploadedImage}
              onClear={handleClearImage}
            />

            {uploadedImage && (
              <ResultPreview
                originalImage={uploadedImage}
                resultImage={resultImage}
                isLoading={isLoading}
                error={error}
                onDownload={handleDownload}
              />
            )}

            {/* Apply button */}
            {uploadedImage && (
              <button
                onClick={handleApply}
                disabled={!canApply}
                className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed relative overflow-hidden"
                style={{
                  background: canApply
                    ? "linear-gradient(135deg, #a855f7, #ec4899)"
                    : "rgba(42,42,58,0.8)",
                  color: canApply ? "white" : "#6b7280",
                }}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating your look...
                  </span>
                ) : !apiKey ? (
                  "Add API Key to Apply →"
                ) : !selectedProduct ? (
                  "Select a product to apply"
                ) : (
                  `Apply ${selectedProduct.name}${selectedColor ? ` in ${selectedColor.name}` : ""} →`
                )}
              </button>
            )}
          </div>

          {/* Right: Product panel */}
          <div
            className="rounded-2xl border p-4 flex flex-col gap-4"
            style={{ background: "#1a1a24", borderColor: "#2a2a3a", minHeight: "500px" }}
          >
            <div>
              <h3 className="text-sm font-semibold text-white">Products</h3>
              <p className="text-xs text-[#6b7280] mt-0.5">Choose what to try on</p>
            </div>

            <ProductPanel
              selectedProduct={selectedProduct}
              selectedColor={selectedColor}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                setResultImage(null);
                setError(null);
              }}
              onSelectColor={setSelectedColor}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#2a2a3a] px-6 py-4 text-center">
          <p className="text-[11px] text-[#4b5563]">
            Powered by{" "}
            <span className="text-purple-400">Nano Banana Pro</span> (Gemini 3 Pro Image) via fal.ai ·{" "}
            Your API key is stored locally and never shared
          </p>
        </footer>
      </main>
    </div>
  );
}
