/*
  Placeholder product data for the shop index.

  TODO (when BigCommerce wires up):
    - Replace this static array with a fetch from the BigCommerce Storefront API
    - Keep the Product type shape stable - ProductCard consumes it
    - Add a server-side data loader at lib/shop/loadProducts.ts that returns Product[]
    - Page becomes async server component awaiting the loader

  Categories follow CLAUDE.md §6.6 (use-case, not garment taxonomy).
  Manufacturer names are real Australian workwear suppliers used as placeholder reseller brands.
*/

export type ProductCategory =
  | "workwear"
  | "hi-vis"
  | "corporate"
  | "hospitality"
  | "safety"
  | "branded";

export type Gender = "men" | "women" | "unisex";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  workwear: "Workwear",
  "hi-vis": "Hi-vis",
  corporate: "Corporate",
  hospitality: "Hospitality",
  safety: "Safety",
  branded: "Branded",
};

export const GENDER_LABELS: Record<Gender, string> = {
  men: "Men",
  women: "Women",
  unisex: "Unisex",
};

export type Colour = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  code: string;
  manufacturer: string;
  category: ProductCategory;
  gender: Gender;
  priceMin: number;
  priceMax: number;
  colours: Colour[];
};

// Common colour palette reused across products. Realistic workwear colour register.
const C = {
  navy: { name: "Navy", hex: "#1A2B4A" },
  black: { name: "Black", hex: "#0A0A0A" },
  white: { name: "White", hex: "#FAFAF7" },
  charcoal: { name: "Charcoal", hex: "#3A3A3A" },
  khaki: { name: "Khaki", hex: "#8B7E5A" },
  sand: { name: "Sand", hex: "#C9B587" },
  lightBlue: { name: "Light blue", hex: "#B0CFE5" },
  sky: { name: "Sky", hex: "#5B8FB5" },
  frenchNavy: { name: "French navy", hex: "#2B3D5C" },
  hiVisYellow: { name: "Hi-vis yellow", hex: "#E8E84A" },
  hiVisOrange: { name: "Hi-vis orange", hex: "#E8722B" },
  bottle: { name: "Bottle green", hex: "#2E5A3D" },
  burgundy: { name: "Burgundy", hex: "#6B1F2A" },
  stone: { name: "Stone", hex: "#B5A88E" },
  olive: { name: "Olive", hex: "#707053" },
  lightGrey: { name: "Light grey", hex: "#C5C5C0" },
  darkGrey: { name: "Dark grey", hex: "#4A4A4A" },
  forest: { name: "Forest", hex: "#3A5A3A" },
  slate: { name: "Slate blue", hex: "#4A6B8C" },
  rust: { name: "Rust", hex: "#A8543A" },
  royal: { name: "Royal blue", hex: "#1E4FB5" },
  cream: { name: "Cream", hex: "#EFE6D5" },
  taupe: { name: "Taupe", hex: "#9C8B7E" },
} as const;

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getAllProductIds(): string[] {
  return products.map((p) => p.id);
}

export const products: Product[] = [
  // Workwear (6)
  {
    id: "wkw-bs6929",
    name: "Heavyweight cotton drill cargo pant",
    code: "BS6929",
    manufacturer: "Bisley",
    category: "workwear",
    gender: "unisex",
    priceMin: 58,
    priceMax: 72,
    colours: [C.navy, C.khaki, C.black, C.charcoal, C.sand, C.olive],
  },
  {
    id: "wkw-y07294",
    name: "Lightweight cotton work shirt",
    code: "Y07294",
    manufacturer: "Hard Yakka",
    category: "workwear",
    gender: "unisex",
    priceMin: 42,
    priceMax: 48,
    colours: [C.navy, C.khaki, C.charcoal, C.sand],
  },
  {
    id: "wkw-k04050",
    name: "Permanent press long-sleeve shirt",
    code: "K04050",
    manufacturer: "King Gee",
    category: "workwear",
    gender: "unisex",
    priceMin: 55,
    priceMax: 60,
    colours: [C.navy, C.lightBlue, C.white, C.sky, C.charcoal],
  },
  {
    id: "wkw-bpl6015",
    name: "Stretch cotton drill work pant",
    code: "BPL6015",
    manufacturer: "Bisley",
    category: "workwear",
    gender: "unisex",
    priceMin: 62,
    priceMax: 78,
    colours: [C.navy, C.black, C.khaki, C.sand, C.charcoal],
  },
  {
    id: "wkw-y06700",
    name: "Lined cotton drill jacket",
    code: "Y06700",
    manufacturer: "Hard Yakka",
    category: "workwear",
    gender: "unisex",
    priceMin: 98,
    priceMax: 118,
    colours: [C.navy, C.black, C.khaki],
  },
  {
    id: "wkw-zj290",
    name: "Soft-shell work jacket",
    code: "ZJ290",
    manufacturer: "Syzmik",
    category: "workwear",
    gender: "unisex",
    priceMin: 115,
    priceMax: 135,
    colours: [C.black, C.navy, C.charcoal, C.darkGrey],
  },

  // Hi-vis (6)
  {
    id: "hv-bs6448t",
    name: "Day/night closed front shirt",
    code: "BS6448T",
    manufacturer: "Bisley",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 52,
    priceMax: 62,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },
  {
    id: "hv-zh231",
    name: "Hi-vis polo with biomotion tape",
    code: "ZH231",
    manufacturer: "Syzmik",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 48,
    priceMax: 58,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },
  {
    id: "hv-6hvn",
    name: "Lightweight hi-vis micromesh polo",
    code: "6HVN",
    manufacturer: "JB's Wear",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 36,
    priceMax: 42,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },
  {
    id: "hv-y02340",
    name: "Hi-vis cargo pant with reflective tape",
    code: "Y02340",
    manufacturer: "Hard Yakka",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 68,
    priceMax: 82,
    colours: [C.navy, C.charcoal, C.black],
  },
  {
    id: "hv-bj6059t",
    name: "Hi-vis soft-shell jacket",
    code: "BJ6059T",
    manufacturer: "Bisley",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 128,
    priceMax: 148,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },
  {
    id: "hv-zt478",
    name: "Hi-vis hoodie with reflective tape",
    code: "ZT478",
    manufacturer: "Syzmik",
    category: "hi-vis",
    gender: "unisex",
    priceMin: 78,
    priceMax: 92,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },

  // Corporate (6)
  {
    id: "cp-4dsbls",
    name: "Stretch business shirt",
    code: "4DSBLS",
    manufacturer: "JB's Wear",
    category: "corporate",
    gender: "men",
    priceMin: 52,
    priceMax: 58,
    colours: [C.white, C.lightBlue, C.sky, C.frenchNavy, C.charcoal],
  },
  {
    id: "cp-s20011",
    name: "Premium oxford business shirt",
    code: "S20011",
    manufacturer: "Stencil",
    category: "corporate",
    gender: "men",
    priceMin: 68,
    priceMax: 78,
    colours: [C.white, C.lightBlue, C.sky, C.frenchNavy],
  },
  {
    id: "cp-as1908",
    name: "Slim-fit corporate chino",
    code: "1908",
    manufacturer: "AS Colour",
    category: "corporate",
    gender: "unisex",
    priceMin: 72,
    priceMax: 82,
    colours: [C.navy, C.black, C.khaki, C.charcoal, C.stone],
  },
  {
    id: "cp-4dswbls",
    name: "Women's tailored blouse",
    code: "4DSWBLS",
    manufacturer: "JB's Wear",
    category: "corporate",
    gender: "women",
    priceMin: 54,
    priceMax: 60,
    colours: [C.white, C.lightBlue, C.frenchNavy, C.black, C.cream],
  },
  {
    id: "cp-s25011",
    name: "V-neck corporate knit",
    code: "S25011",
    manufacturer: "Stencil",
    category: "corporate",
    gender: "unisex",
    priceMin: 58,
    priceMax: 65,
    colours: [C.navy, C.charcoal, C.black, C.burgundy],
  },
  {
    id: "cp-s22011",
    name: "Pinpoint cotton dress shirt",
    code: "S22011",
    manufacturer: "Stencil",
    category: "corporate",
    gender: "men",
    priceMin: 72,
    priceMax: 82,
    colours: [C.white, C.lightBlue, C.frenchNavy],
  },

  // Hospitality (6)
  {
    id: "hs-ab00",
    name: "Three-quarter bib apron",
    code: "AB00",
    manufacturer: "Chef Works",
    category: "hospitality",
    gender: "unisex",
    priceMin: 32,
    priceMax: 36,
    colours: [
      C.black,
      C.navy,
      C.khaki,
      C.burgundy,
      C.charcoal,
      C.cream,
      C.olive,
      C.taupe,
    ],
  },
  {
    id: "hs-bbcs",
    name: "Long-sleeve chef coat",
    code: "BBCS",
    manufacturer: "Chef Works",
    category: "hospitality",
    gender: "unisex",
    priceMin: 62,
    priceMax: 72,
    colours: [C.white, C.black, C.charcoal],
  },
  {
    id: "hs-2lcp",
    name: "Service polo with chest pocket",
    code: "2LCP",
    manufacturer: "JB's Wear",
    category: "hospitality",
    gender: "unisex",
    priceMin: 36,
    priceMax: 42,
    colours: [
      C.navy,
      C.black,
      C.burgundy,
      C.bottle,
      C.charcoal,
      C.white,
      C.frenchNavy,
    ],
  },
  {
    id: "hs-as1100",
    name: "Bistro waist apron",
    code: "1100",
    manufacturer: "AS Colour",
    category: "hospitality",
    gender: "unisex",
    priceMin: 28,
    priceMax: 32,
    colours: [C.black, C.navy, C.charcoal, C.olive, C.burgundy, C.taupe],
  },
  {
    id: "hs-4psi",
    name: "Women's tailored service shirt",
    code: "4PSI",
    manufacturer: "JB's Wear",
    category: "hospitality",
    gender: "women",
    priceMin: 44,
    priceMax: 52,
    colours: [C.white, C.black, C.charcoal, C.frenchNavy],
  },
  {
    id: "hs-bplw",
    name: "Pull-on chef pant",
    code: "BPLW",
    manufacturer: "Chef Works",
    category: "hospitality",
    gender: "unisex",
    priceMin: 52,
    priceMax: 62,
    colours: [C.black, C.charcoal],
  },

  // Safety (6)
  {
    id: "sf-bs8030",
    name: "FR-rated work shirt",
    code: "BS8030",
    manufacturer: "Bisley",
    category: "safety",
    gender: "unisex",
    priceMin: 98,
    priceMax: 118,
    colours: [C.navy, C.hiVisOrange, C.hiVisYellow],
  },
  {
    id: "sf-k53030",
    name: "ARC-rated coverall",
    code: "K53030",
    manufacturer: "King Gee",
    category: "safety",
    gender: "unisex",
    priceMin: 185,
    priceMax: 215,
    colours: [C.navy, C.hiVisOrange],
  },
  {
    id: "sf-bpf6029",
    name: "Flame-resistant cargo pant",
    code: "BPF6029",
    manufacturer: "Bisley",
    category: "safety",
    gender: "unisex",
    priceMin: 128,
    priceMax: 148,
    colours: [C.navy, C.charcoal],
  },
  {
    id: "sf-zj380",
    name: "Wet weather rain jacket",
    code: "ZJ380",
    manufacturer: "Syzmik",
    category: "safety",
    gender: "unisex",
    priceMin: 98,
    priceMax: 118,
    colours: [C.hiVisYellow, C.hiVisOrange, C.navy, C.black],
  },
  {
    id: "sf-y06650",
    name: "Insulated freezer jacket",
    code: "Y06650",
    manufacturer: "Hard Yakka",
    category: "safety",
    gender: "unisex",
    priceMin: 135,
    priceMax: 165,
    colours: [C.navy, C.black],
  },
  {
    id: "sf-bk1234",
    name: "Hi-vis FR polo",
    code: "BK1234",
    manufacturer: "Bisley",
    category: "safety",
    gender: "unisex",
    priceMin: 72,
    priceMax: 88,
    colours: [C.hiVisYellow, C.hiVisOrange],
  },

  // Branded (6)
  {
    id: "br-as5050",
    name: "Heavy cotton tee",
    code: "5050",
    manufacturer: "AS Colour",
    category: "branded",
    gender: "unisex",
    priceMin: 22,
    priceMax: 28,
    colours: [
      C.white,
      C.black,
      C.navy,
      C.charcoal,
      C.khaki,
      C.bottle,
      C.burgundy,
      C.sand,
      C.lightGrey,
      C.olive,
      C.rust,
      C.royal,
      C.stone,
      C.forest,
      C.slate,
      C.cream,
      C.taupe,
    ],
  },
  {
    id: "br-as5101",
    name: "Premium hoodie",
    code: "5101",
    manufacturer: "AS Colour",
    category: "branded",
    gender: "unisex",
    priceMin: 58,
    priceMax: 68,
    colours: [
      C.black,
      C.navy,
      C.charcoal,
      C.bottle,
      C.burgundy,
      C.olive,
      C.stone,
      C.darkGrey,
      C.lightGrey,
    ],
  },
  {
    id: "br-as1101",
    name: "Six-panel snapback cap",
    code: "1101",
    manufacturer: "AS Colour",
    category: "branded",
    gender: "unisex",
    priceMin: 24,
    priceMax: 28,
    colours: [C.black, C.navy, C.charcoal, C.khaki, C.white, C.sand, C.stone],
  },
  {
    id: "br-as1004",
    name: "Heavyweight canvas tote",
    code: "1004",
    manufacturer: "AS Colour",
    category: "branded",
    gender: "unisex",
    priceMin: 18,
    priceMax: 22,
    colours: [C.cream, C.black, C.navy, C.olive],
  },
  {
    id: "br-zx1",
    name: "Soft-shell zip jacket",
    code: "ZX-1",
    manufacturer: "Stormtech",
    category: "branded",
    gender: "unisex",
    priceMin: 108,
    priceMax: 128,
    colours: [C.black, C.navy, C.charcoal, C.bottle, C.burgundy, C.darkGrey],
  },
  {
    id: "br-s3000",
    name: "Branded drink bottle (700ml)",
    code: "S3000",
    manufacturer: "Stencil",
    category: "branded",
    gender: "unisex",
    priceMin: 14,
    priceMax: 18,
    colours: [C.black, C.navy, C.white, C.charcoal, C.burgundy, C.bottle],
  },
];
