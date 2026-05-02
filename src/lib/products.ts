export type ProductCategory = "foundation" | "lipstick" | "eyeshadow" | "blush" | "eyeliner" | "skincare";

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  colors?: ColorSwatch[];
  prompt: (color?: string) => string;
  icon: string;
}

export const CATEGORIES: { id: ProductCategory; label: string; icon: string }[] = [
  { id: "foundation", label: "Foundation", icon: "💧" },
  { id: "lipstick", label: "Lip Color", icon: "💋" },
  { id: "eyeshadow", label: "Eye Shadow", icon: "✨" },
  { id: "blush", label: "Blush", icon: "🌸" },
  { id: "eyeliner", label: "Eyeliner", icon: "👁️" },
  { id: "skincare", label: "Skincare", icon: "🌿" },
];

export const PRODUCTS: Product[] = [
  // Foundation
  {
    id: "found-1",
    name: "Velvet Glow Foundation",
    brand: "LumineSkin",
    category: "foundation",
    description: "Buildable coverage with a natural satin finish",
    colors: [
      { name: "Porcelain", hex: "#f5e6d8" },
      { name: "Ivory", hex: "#ede0cd" },
      { name: "Sand", hex: "#d4b896" },
      { name: "Warm Beige", hex: "#c8a882" },
      { name: "Honey", hex: "#b8956a" },
      { name: "Caramel", hex: "#9e7a52" },
      { name: "Mocha", hex: "#7a5535" },
      { name: "Espresso", hex: "#4a2c18" },
    ],
    prompt: (color) =>
      `Apply ${color || "natural beige"} foundation makeup to the face for even, flawless skin coverage with a natural satin finish. Smooth out skin texture while keeping it looking realistic and natural.`,
    icon: "💧",
  },
  {
    id: "found-2",
    name: "Dewy Skin Tint",
    brand: "GlowLab",
    category: "foundation",
    description: "Sheer coverage with a luminous dewy finish",
    colors: [
      { name: "Fair", hex: "#f0dfd0" },
      { name: "Light", hex: "#e0c9b0" },
      { name: "Medium", hex: "#c8a882" },
      { name: "Deep", hex: "#8c6040" },
    ],
    prompt: (color) =>
      `Apply a sheer ${color || "light"} skin tint to the face for a dewy, glowing, luminous complexion. Keep skin looking fresh and hydrated with subtle coverage.`,
    icon: "💧",
  },

  // Lipstick
  {
    id: "lip-1",
    name: "Bold Matte Lip",
    brand: "ChromaLip",
    category: "lipstick",
    description: "Intense color payoff with a long-lasting matte finish",
    colors: [
      { name: "Classic Red", hex: "#c0392b" },
      { name: "Deep Burgundy", hex: "#6d1e25" },
      { name: "Rose Pink", hex: "#e8708a" },
      { name: "Nude Beige", hex: "#c8967a" },
      { name: "Plum", hex: "#7d3c60" },
      { name: "Coral", hex: "#e8704a" },
      { name: "Berry", hex: "#8e2d5a" },
      { name: "Mauve", hex: "#b07088" },
    ],
    prompt: (color) =>
      `Apply ${color || "classic red"} matte lipstick to the lips. Give the lips bold, opaque color with a smooth matte finish. Keep the lip shape natural and precise.`,
    icon: "💋",
  },
  {
    id: "lip-2",
    name: "Glass Lip Gloss",
    brand: "ShineBar",
    category: "lipstick",
    description: "High-shine glossy finish with a plumping effect",
    colors: [
      { name: "Clear Gloss", hex: "#f5c2c0" },
      { name: "Baby Pink", hex: "#f0a0b0" },
      { name: "Peachy", hex: "#f0a880" },
      { name: "Rose Gold", hex: "#d4887a" },
      { name: "Berry Gloss", hex: "#c06080" },
    ],
    prompt: (color) =>
      `Apply ${color || "clear"} glossy lip gloss to the lips. Give the lips a shiny, plump, wet-look finish with a hint of color.`,
    icon: "💋",
  },

  // Eyeshadow
  {
    id: "eye-1",
    name: "Smoky Eye Palette",
    brand: "NightFall",
    category: "eyeshadow",
    description: "Dramatic smoky eye with blended depth",
    colors: [
      { name: "Classic Smoky", hex: "#2c2c2c" },
      { name: "Bronze Smoke", hex: "#8b5e3c" },
      { name: "Plum Smoke", hex: "#5c2d5c" },
      { name: "Navy Smoke", hex: "#1a2c5c" },
      { name: "Rose Gold Smoke", hex: "#c08070" },
    ],
    prompt: (color) =>
      `Apply a ${color || "classic smoky"} eyeshadow look to the eyelids. Create a blended, dramatic smoky eye with darker color at the outer corner and lighter in the inner corner. Add depth and dimension.`,
    icon: "✨",
  },
  {
    id: "eye-2",
    name: "Shimmery Highlight",
    brand: "StarDust",
    category: "eyeshadow",
    description: "Luminous shimmer for a bright-eyed look",
    colors: [
      { name: "Champagne", hex: "#f5dba0" },
      { name: "Rose Gold", hex: "#d4887a" },
      { name: "Gold", hex: "#d4a017" },
      { name: "Silver", hex: "#c0c0c8" },
      { name: "Bronze", hex: "#cd7f32" },
      { name: "Lilac", hex: "#c8a0d4" },
    ],
    prompt: (color) =>
      `Apply ${color || "champagne"} shimmery eyeshadow to the eyelids with a metallic, luminous effect. Add a touch of shimmer highlight to the inner corner of the eyes for a bright, glowing look.`,
    icon: "✨",
  },

  // Blush
  {
    id: "blush-1",
    name: "Sunkissed Blush",
    brand: "GlowLab",
    category: "blush",
    description: "Natural flush for a healthy, sun-kissed glow",
    colors: [
      { name: "Peachy Coral", hex: "#e8906a" },
      { name: "Rose", hex: "#e06080" },
      { name: "Dusty Pink", hex: "#d490a0" },
      { name: "Terracotta", hex: "#c06040" },
      { name: "Berry Flush", hex: "#b05070" },
    ],
    prompt: (color) =>
      `Apply ${color || "peachy coral"} blush to the cheeks. Add a natural, healthy flush on the cheekbones with a sun-kissed glow effect. Keep it blended and natural looking.`,
    icon: "🌸",
  },
  {
    id: "blush-2",
    name: "Draping Blush",
    brand: "Sculpt",
    category: "blush",
    description: "Contour-style blush draping for defined cheekbones",
    colors: [
      { name: "Mauve Rose", hex: "#c07890" },
      { name: "Dusty Plum", hex: "#906080" },
      { name: "Warm Pink", hex: "#d07888" },
    ],
    prompt: (color) =>
      `Apply ${color || "mauve rose"} blush in a draping technique — sweeping it from the temples down across the cheekbones toward the nose. Creates a sculpted, editorial look with defined cheekbones.`,
    icon: "🌸",
  },

  // Eyeliner
  {
    id: "liner-1",
    name: "Cat Eye Liner",
    brand: "FlickStick",
    category: "eyeliner",
    description: "Precise wing for a classic cat eye",
    colors: [
      { name: "Jet Black", hex: "#0a0a0a" },
      { name: "Brown", hex: "#3d2012" },
      { name: "Navy", hex: "#0a1a3a" },
      { name: "Forest Green", hex: "#1a3a1a" },
    ],
    prompt: (color) =>
      `Apply a ${color || "jet black"} cat eye eyeliner to the upper lash line with a precise winged flick at the outer corner. Create a classic, elegant cat eye look.`,
    icon: "👁️",
  },
  {
    id: "liner-2",
    name: "Graphic Liner",
    brand: "ArtLine",
    category: "eyeliner",
    description: "Bold graphic liner for an artistic statement look",
    colors: [
      { name: "White", hex: "#f0f0f0" },
      { name: "Gold", hex: "#d4a017" },
      { name: "Electric Blue", hex: "#0050c8" },
      { name: "Emerald", hex: "#007850" },
    ],
    prompt: (color) =>
      `Apply ${color || "white"} graphic eyeliner in an artistic, bold style around the eyes. Create a modern, editorial graphic liner look.`,
    icon: "👁️",
  },

  // Skincare
  {
    id: "skin-1",
    name: "Glow Serum",
    brand: "VitaGlow",
    category: "skincare",
    description: "Vitamin C brightening serum for radiant, even skin",
    prompt: () =>
      `Apply a vitamin C brightening effect to the skin. Make the complexion appear more radiant, even-toned, and glowing. Reduce the appearance of dark spots and give the skin a healthy luminous look.`,
    icon: "🌿",
  },
  {
    id: "skin-2",
    name: "Hydra Plump Moisturizer",
    brand: "AquaLux",
    category: "skincare",
    description: "Deep hydration for plump, bouncy skin",
    prompt: () =>
      `Apply a deep hydration effect to the skin. Make the face look plumper, more moisturized, and youthful with a dewy, bouncy texture. Reduce the appearance of fine lines.`,
    icon: "🌿",
  },
  {
    id: "skin-3",
    name: "Retinol Renewal Cream",
    brand: "AgeBack",
    category: "skincare",
    description: "Anti-aging retinol treatment for smoother skin",
    prompt: () =>
      `Apply an anti-aging retinol effect to the skin. Make the face look smoother with reduced fine lines and wrinkles. Give the skin a more refined, even texture.`,
    icon: "🌿",
  },
];
