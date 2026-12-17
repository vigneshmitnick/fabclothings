export const COMPANY_CONFIG = {
  name: "ApexKnit Textiles",
  tagline: "Direct OEM/ODM Garment & Fabric Manufacturing",
  city: "Tiruppur, Tamil Nadu, India",
  address: "Plot 42, SIDCO Industrial Estate, Tiruppur - 641606, Tamil Nadu, India",
  email: "exports@apexknittextiles.com",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210", // International format without '+'
  apiEndpoint: "https://your-backend-api.com/api/inquiries", // Replace with your Node/Supabase/Formspree endpoint
};

export const PRODUCT_CATALOG = [
  {
    id: "sportswear",
    category: "Sportswear & Activewear",
    title: "Performance Jerseys, Tracksuits & Gymwear",
    description:
      "Engineered athletic apparel crafted with moisture-wicking micro-polyester, mesh panels, and 4-way stretch poly-spandex.",
    fabrics: "Dry-Fit Micro-Poly, Dot-Knit Mesh, Poly-Spandex",
    gsmRange: "130 – 260 GSM",
    moq: "100 Pcs / Style",
    customization: ["Full Sublimation", "Silicone Heat Transfer", "Reflective Prints", "Custom Waistbands"],
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    badge: "High Demand",
  },
  {
    id: "tshirts",
    category: "T-Shirts & Polos",
    title: "Crew Neck, Oversized & Piqué Polo T-Shirts",
    description:
      "Retail-ready blank and custom-branded knit tees using 100% ring-spun combed cotton with enzyme bio-wash and anti-shrinkage treatment.",
    fabrics: "100% Combed Cotton, Single Jersey, Honeycomb Piqué, Supima",
    gsmRange: "160 – 260 GSM",
    moq: "100 Pcs / Color",
    customization: ["High-Density Screen Print", "DTF & Puff Print", "3D Embroidery", "Woven Neck Labels"],
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
  },
  {
    id: "sweatshirts",
    category: "Sweatshirts & Hoodies",
    title: "Heavyweight Pullover & Zip-Up Hoodies",
    description:
      "Structured streetwear and corporate winter layers made from loop-knit French Terry and warm brushed 3-thread fleece.",
    fabrics: "French Terry, Brushed 3-Thread Fleece, Cotton-Poly Fleece",
    gsmRange: "280 – 420 GSM",
    moq: "100 Pcs / Style",
    customization: ["Chenille Patches", "Acid / Vintage Wash", "Custom Metal Aglets", "Puff & Screen Print"],
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    badge: "Heavyweight",
  },
  {
    id: "sweaters",
    category: "Knitted Sweaters",
    title: "Flat-Knit Pullovers, Cardigans & Vests",
    description:
      "Precision computerized flat-bed knitted sweaters in 7GG to 14GG gauges using combed cotton, merino wool blends, and anti-pill acrylic.",
    fabrics: "100% Cotton Yarn, Wool-Acrylic Blend, Viscose Nylon",
    gsmRange: "7GG – 14GG Knit",
    moq: "150 Pcs / Style",
    customization: ["Jacquard Knit Patterns", "Ribbed Cuffs & Collars", "Custom Horn/Metal Buttons", "Brand Tags"],
    imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    badge: "Flat-Knit",
  },
];

export const FABRIC_LIBRARY = [
  {
    name: "100% Combed Cotton (Single Jersey & Piqué)",
    category: "Cotton",
    gsm: "160 – 240 GSM",
    finish: "Bio-washed, Silicone Softener, Pre-shrunk (<3%)",
    bestFor: "T-Shirts, Oversized Streetwear, Corporate Polos",
  },
  {
    name: "Performance Polyester & Dry-Fit Mesh",
    category: "Polyester",
    gsm: "130 – 200 GSM",
    finish: "Moisture-wicking, Anti-microbial, Quick-Dry, Sublimation-Ready",
    bestFor: "Sports Jerseys, Running Tees, Team Kits",
  },
  {
    name: "Cotton-Polyester Blends (CVC 60/40 & PC 65/35)",
    category: "Blends",
    gsm: "180 – 260 GSM",
    finish: "High Colorfastness, Wrinkle-Resistant, Durable",
    bestFor: "Uniforms, Promotional Apparel, Workwear",
  },
  {
    name: "French Terry & Brushed 3-Thread Fleece",
    category: "Fleece",
    gsm: "280 – 420 GSM",
    finish: "Anti-pilling, Peach Finish, Compaction Treated",
    bestFor: "Hoodies, Sweatshirts, Joggers, Winterwear",
  },
  {
    name: "Flat-Knit Sweater Yarns (Cotton, Wool & Acrylic)",
    category: "Knitwear",
    gsm: "7GG to 14GG",
    finish: "High Stretch Recovery, Soft Handfeel, Anti-Static",
    bestFor: "Pullovers, Cardigans, School & Corporate Sweaters",
  },
  {
    name: "Poly-Spandex & Nylon-Spandex (4-Way Stretch)",
    category: "Stretch",
    gsm: "200 – 280 GSM",
    finish: "High Compression, Squat-Proof, Breathable",
    bestFor: "Gymwear, Compression Tops, Leggings, Athleisure",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Yarn Sourcing & Knitting",
    desc: "Sourcing certified cotton and filament polyester yarns, knitted in-house on circular & flat-bed machines.",
  },
  {
    step: "02",
    title: "Dyeing & Bio-Wash Finishing",
    desc: "OEKO-TEX compliant reactive/disperse dyeing with enzyme bio-wash and tubular compaction.",
  },
  {
    step: "03",
    title: "CAD Pattern Making & Cutting",
    desc: "Precision digital grading and automated fabric spreading for zero-distortion panel cutting.",
  },
  {
    step: "04",
    title: "Printing & Embroidery",
    desc: "In-house screen printing, rotary sublimation, DTF transfers, and multi-head computerized embroidery.",
  },
  {
    step: "05",
    title: "Multi-Line Stitching & Tagging",
    desc: "Assembly-line stitching with Juki/Brother machines, custom woven neck labels, and wash care tags.",
  },
  {
    step: "06",
    title: "AQL Inspection & Export Packing",
    desc: "4-point fabric & garment inspection, metal detection, poly-bagging, and export carton palletization.",
  },
];

export const INFRASTRUCTURE_STATS = [
  { label: "Monthly Garment Capacity", value: 50000, suffix: "+" },
  { label: "Years of Manufacturing", value: 15, suffix: "+" },
  { label: "Stitching & Knitting Machines", value: 120, suffix: "+" },
  { label: "Quality Inspection Rate", value: 100, suffix: "%" },
];

export const FAQ_ITEMS = [
  {
    question: "What is your Minimum Order Quantity (MOQ)?",
    answer:
      "Our standard MOQ is 100 pieces per style/color for T-shirts, sportswear, and sweatshirts, and 150 pieces for flat-knit sweaters. For bulk fabric rolls, the MOQ starts at 100 kg per color.",
  },
  {
    question: "How long does sample development take?",
    answer:
      "Custom pre-production samples (including custom fabric GSM, printing, or embroidery) take 7 to 10 working days after tech-pack and artwork confirmation.",
  },
  {
    question: "What is the lead time for bulk production?",
    answer:
      "Bulk production typically takes 20 to 30 working days depending on order volume, dyeing requirements, and embellishment complexity.",
  },
  {
    question: "Do you provide private labeling and custom packaging?",
    answer:
      "Yes. We offer full OEM/ODM private label services including custom woven neck labels, screen-printed neck tags, hang tags, barcoding, and branded frosted zipper polybags.",
  },
];
