"use client";

import { useState } from "react";
import { CATEGORIES, PRODUCTS, Product, ProductCategory, ColorSwatch } from "@/lib/products";

interface ProductPanelProps {
  selectedProduct: Product | null;
  selectedColor: ColorSwatch | null;
  onSelectProduct: (product: Product) => void;
  onSelectColor: (color: ColorSwatch) => void;
}

export default function ProductPanel({
  selectedProduct,
  selectedColor,
  onSelectProduct,
  onSelectColor,
}: ProductPanelProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("lipstick");

  const categoryProducts = PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Category tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
            style={{
              background: activeCategory === cat.id ? "rgba(168,85,247,0.2)" : "rgba(42,42,58,0.5)",
              color: activeCategory === cat.id ? "#c084fc" : "#9ca3af",
              border: `1px solid ${activeCategory === cat.id ? "rgba(168,85,247,0.4)" : "transparent"}`,
            }}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product list */}
      <div className="flex flex-col gap-2 overflow-y-auto scrollbar-thin flex-1">
        {categoryProducts.map((product) => {
          const isSelected = selectedProduct?.id === product.id;
          return (
            <div key={product.id}>
              <button
                onClick={() => {
                  onSelectProduct(product);
                  if (product.colors?.length) {
                    onSelectColor(product.colors[0]);
                  }
                }}
                className="w-full text-left p-3 rounded-xl border transition-all cursor-pointer"
                style={{
                  background: isSelected ? "rgba(168,85,247,0.1)" : "rgba(26,26,36,0.8)",
                  borderColor: isSelected ? "rgba(168,85,247,0.4)" : "#2a2a3a",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                    style={{ background: isSelected ? "rgba(168,85,247,0.2)" : "#0f0f13" }}
                  >
                    {product.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{product.name}</p>
                    <p className="text-[11px] text-[#6b7280]">{product.brand}</p>
                  </div>
                  {isSelected && (
                    <div className="ml-auto shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: "rgba(168,85,247,0.3)", color: "#c084fc" }}>
                      ✓
                    </div>
                  )}
                </div>

                {isSelected && (
                  <p className="text-[11px] text-[#9ca3af] mt-2 ml-13">{product.description}</p>
                )}
              </button>

              {/* Color swatches */}
              {isSelected && product.colors && product.colors.length > 0 && (
                <div className="mt-2 ml-1 px-3 pb-3 rounded-b-xl" style={{ background: "rgba(168,85,247,0.05)" }}>
                  <p className="text-[10px] text-[#6b7280] uppercase tracking-wide mb-2">Select shade</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => {
                      const isColorSelected = selectedColor?.name === color.name;
                      return (
                        <button
                          key={color.name}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectColor(color);
                          }}
                          title={color.name}
                          className="group relative cursor-pointer"
                        >
                          <div
                            className="w-6 h-6 rounded-full transition-transform"
                            style={{
                              backgroundColor: color.hex,
                              transform: isColorSelected ? "scale(1.2)" : "scale(1)",
                              boxShadow: isColorSelected
                                ? `0 0 0 2px #0f0f13, 0 0 0 3px #a855f7`
                                : `0 0 0 1px rgba(255,255,255,0.1)`,
                            }}
                          />
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 rounded text-[10px] text-white bg-[#1a1a24] border border-[#2a2a3a] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {color.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {selectedColor && (
                    <p className="text-xs text-purple-300 mt-2">
                      Selected: <span className="font-medium">{selectedColor.name}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
