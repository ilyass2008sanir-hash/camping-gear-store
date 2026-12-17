export type ProductImage = {
  url: string
  alt: string
  angle: 'front' | 'detail' | 'in-use'
}

export type ProductVariant = {
  id: string
  name: string
  price: number
  inStock: boolean
}

export type Product = {
  id: string
  name: string
  tagline: string
  description: string
  keySpecs: Array<{ label: string; value: string }>
  whatInBox: string[]
  careTips: string[]
  images: ProductImage[]
  variants: ProductVariant[]
  category: string
  weight: string
  materials: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "Compact Backpacking Stove",
    tagline: "Boil water fast, lighten your pack",
    description: "The Compact Backpacking Stove is a ultralight, wind-resistant canister stove designed for solo hikers and minimalist campers. It folds flat, fits in a pocket, and delivers 9,000 BTU output with a piezo ignition that works in freezing temps.",
    keySpecs: [
      { label: "Weight", value: "56 g" },
      { label: "Fuel Type", value: "Isobutane/Propane canister" },
      { label: "Boil Time", value: "3.5 min (0.5 L water)" },
      { label: "Packed Size", value: "45 × 25 × 12 mm" },
    ],
    whatInBox: [
      "Stove body",
      "Integrated windscreen",
      "Pot support",
      "Piezo ignition",
      "Storage pouch",
    ],
    careTips: [
      "Clean burner head after each use with a soft brush",
      "Store in a dry place away from direct sunlight",
      "Replace fuel canister if damaged or expired",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        alt: "Compact stove set with windscreen ready on a rock at camp",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1631635589499-afd87d52bf64?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of canister stove burner head and ignition",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=800&q=80",
        alt: "Stove boiling water on a campsite table with steam rising",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "1a", name: "Stove Only", price: 89, inStock: true },
      { id: "1b", name: "Stove + Fuel Canister", price: 119, inStock: true },
    ],
    category: "Camp Kitchen & Stoves",
    weight: "56 g",
    materials: ["Titanium alloy", "Stainless steel", "Brass"],
  },
  {
    id: "2",
    name: "Full-Grain Bushcraft Knife",
    tagline: "A blade that earns its keep",
    description: "Hand-forged from 1095 high-carbon steel, this full-tang bushcraft knife features a 4-inch drop-point blade with a Scandinavian grind. The full-grain leather sheath and contoured walnut handle ensure a secure grip in all weather conditions.",
    keySpecs: [
      { label: "Blade Length", value: "102 mm (4 in)" },
      { label: "Total Length", value: "229 mm (9 in)" },
      { label: "Weight", value: "210 g" },
      { label: "Blade Steel", value: "1095 High-Carbon" },
      { label: "Hardness", value: "58-60 HRC" },
    ],
    whatInBox: [
      "Bushcraft knife",
      "Full-grain leather sheath",
      "Fire steel striker",
      "Waxed cord lanyard",
    ],
    careTips: [
      "Oil blade with food-safe mineral oil monthly",
      "Sharpen with a ceramic rod or diamond stone",
      "Condition leather sheath with neatsfoot oil",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1588597575483-f4e43e191c94?auto=format&fit=crop&w=800&q=80",
        alt: "Hero front 3/4 shot of knife on wooden table",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1592066020953-4b41cc1e6d00?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of blade edge and Scandinavian grind",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1579232289876-ed4b4ffccb09?auto=format&fit=crop&w=800&q=80",
        alt: "Knife in use splitting kindling at camp",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "2a", name: "Knife Only", price: 159, inStock: true },
      { id: "2b", name: "Knife + Fire Steel + Lanyard", price: 189, inStock: true },
    ],
    category: "Navigation & Multi-Tools",
    weight: "210 g",
    materials: ["1095 High-Carbon Steel", "Walnut Handle", "Full-Grain Leather"],
  },
  {
    id: "3",
    name: "Rechargeable Camp Lantern",
    tagline: "1000 lumens, 360° warmth, all night",
    description: "The Rechargeable Camp Lantern provides 360° warm white light at up to 1,000 lumens, adjustable brightness, and a built-in 10,000 mAh power bank. IPX6 water-resistant, USB-C rechargeable, and includes a magnetic base for quick setup on tent poles or metal surfaces.",
    keySpecs: [
      { label: "Max Lumens", value: "1,000" },
      { label: "Battery Capacity", value: "10,000 mAh" },
      { label: "Runtime", value: "Up to 120 hrs (low)" },
      { label: "Water Resistance", value: "IPX6" },
      { label: "Charge Time", value: "4 hrs (USB-C)" },
    ],
    whatInBox: [
      "Lantern body",
      "USB-C charging cable",
      "Magnetic base",
      "Carabiner hook",
      "Quick-start guide",
    ],
    careTips: [
      "Recharge fully before storage",
      "Wipe down with damp cloth after use",
      "Avoid submerging beyond IPX6 rating",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1555488205-d5e67846cf40?auto=format&fit=crop&w=800&q=80",
        alt: "Lantern glowing on campsite table at night",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1596093019686-550d740a2870?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of USB-C port and control buttons",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1620354844460-766aa8db3f12?auto=format&fit=crop&w=800&q=80",
        alt: "Lantern hanging inside tent illuminating interior",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "3a", name: "Lantern Only", price: 89, inStock: true },
      { id: "3b", name: "Lantern + Magnetic Base", price: 99, inStock: true },
    ],
    category: "Lighting & Power",
    weight: "340 g",
    materials: ["ABS Plastic", "Silicone Gasket", "Aluminum Alloy"],
  },
  {
    id: "4",
    name: "Insulated Thermal Bottle & Cookset",
    tagline: "Hot coffee, cold drinks, ready to cook",
    description: "This 1.5-liter insulated thermal bottle features a stainless-steel vacuum wall, a screw-top lid that doubles as a 500 ml cooking pot, and a built-in nesting cup. Keeps liquids hot for 12 hrs, cold for 24 hrs, and nests compactly for pack efficiency.",
    keySpecs: [
      { label: "Capacity", value: "1.5 L (bottle) + 0.5 L (pot)" },
      { label: "Weight", value: "380 g" },
      { label: "Insulation", value: "Vacuum double-wall" },
      { label: "Temp Retention", value: "Hot 12 h / Cold 24 h" },
      { label: "Material", value: "18/8 Stainless Steel" },
    ],
    whatInBox: [
      "Thermal bottle",
      "Screw-top lid/pot",
      "Nesting cup",
      "Silicone gasket",
      "Mesh carry bag",
    ],
    careTips: [
      "Hand wash only",
      "Avoid bleach or abrasive cleaners",
      "Store with lid off to prevent odor",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1539183204366-63a0589187ab?auto=format&fit=crop&w=800&q=80",
        alt: "Bottle and pot set on trail bench",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1515696955266-4f67e13219e8?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of lid threads and nesting cup",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1529385101576-4e03aae38ffc?auto=format&fit=crop&w=800&q=80",
        alt: "Cooking soup over stove using the pot",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "4a", name: "Bottle + Pot + Cup", price: 79, inStock: true },
      { id: "4b", name: "Full Set + Mesh Bag", price: 94, inStock: true },
    ],
    category: "Camp Kitchen & Stoves",
    weight: "380 g",
    materials: ["18/8 Stainless Steel", "Food-grade Silicone"],
  },
  {
    id: "5",
    name: "Weatherproof Gear Pack",
    tagline: "35L, 100% waterproof, carry it all",
    description: "The Weatherproof Gear Pack is a 35-liter roll-top backpack constructed from 1000D TPU-coated nylon with welded seams. It includes a ventilated hip belt, internal frame, and a dedicated wet/dry compartment. Built for multi-day treks and wet conditions.",
    keySpecs: [
      { label: "Capacity", value: "35 L" },
      { label: "Weight", value: "1.2 kg" },
      { label: "Waterproof Rating", value: "IPX8" },
      { label: "Frame", value: "Internal aluminum stays" },
      { label: "Dimensions", value: "55 × 30 × 20 cm" },
    ],
    whatInBox: [
      "Backpack",
      "Rain cover",
      "Hip belt padding",
      "Frame stays",
      "Compression straps",
    ],
    careTips: [
      "Wipe down with wet cloth",
      "Air dry after wet use",
      "Reapply DWR spray annually",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80",
        alt: "Pack on hiker's back on mountain ridge",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of roll-top closure and welded seam",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1476979735039-2fdea9e9e407?auto=format&fit=crop&w=800&q=80",
        alt: "Pack opened showing internal wet/dry compartment",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "5a", name: "Pack Only", price: 179, inStock: true },
      { id: "5b", name: "Pack + Rain Cover", price: 199, inStock: true },
    ],
    category: "Packs & Sleep Systems",
    weight: "1.2 kg",
    materials: ["1000D TPU-Coated Nylon", "Aluminum Stays", "YKK AquaGuard Zippers"],
  },
  {
    id: "6",
    name: "Ultralight Tarp Shelter",
    tagline: "1.8kg, 4-season protection",
    description: "The Ultralight Tarp Shelter is a 3×3 m DCF (Dyneema Composite Fabric) tarp with 10 reinforced guy-out points, titanium cord locks, and a full set of 3.5mm guylines. Sets up in under 2 minutes with trekking poles or branches.",
    keySpecs: [
      { label: "Size", value: "3 × 3 m" },
      { label: "Weight", value: "1.8 kg" },
      { label: "Material", value: "DCF (Dyneema Composite Fabric)" },
      { label: "Waterproof", value: "1,500 mm hydrostatic head" },
      { label: "R-Value", value: "0.6" },
    ],
    whatInBox: [
      "DCF tarp",
      "10 titanium cord locks",
      "20 m 3.5 mm guylines",
      "8 titanium stakes",
      "Stuff sack",
    ],
    careTips: [
      "Rinse with fresh water after salt exposure",
      "Store loosely in a breathable sack",
      "Patch small tears with DCF repair tape",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1645674364847-80dfeae3ef82?auto=format&fit=crop&w=800&q=80",
        alt: "Tarp pitched between trees in forest",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1588585954086-ccdb0b57d266?auto=format&fit=crop&w=800&q=80",
        alt: "Close-up of cord lock and guyline knot",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1601690772364-13d8ca9cf930?auto=format&fit=crop&w=800&q=80",
        alt: "Interior view of tarp shelter during rain",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "6a", name: "Tarp Only", price: 249, inStock: true },
      { id: "6b", name: "Tarp + Stakes + Guylines", price: 299, inStock: true },
    ],
    category: "Shelters & Tents",
    weight: "1.8 kg",
    materials: ["DCF (Dyneema Composite Fabric)", "Titanium Hardware"],
  },
]