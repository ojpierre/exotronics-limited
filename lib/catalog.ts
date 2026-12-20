export type HardwareCategory =
  | "Laptops"
  | "Printers"
  | "Displays & Tablets"
  | "Mobile & Audio"
  | "Smart & Power"

export interface HardwareConfigOption {
  label: string
  priceDelta: number
  available: boolean
}

export interface SpecBenefit {
  label: string
  value: string
  benefit: string
}

export interface HardwareProduct {
  /** Present only for live products: the whole-shilling amounts charged by M-Pesa. */
  priceKes?: number
  installationKes?: number
  id: string
  sku: string
  name: string
  shortTag: string
  shortBenefit: string
  headline: string
  price: number
  category: HardwareCategory
  subcategory: string
  image: string
  caption: string
  summary: string
  whoItIsFor: string
  specBenefits: SpecBenefit[]
  riskReversal: string
  installationFee: number
  installationLabel: string
  deliveryWindow: string
  warranty: string
  slaTier: string
  inStock: boolean
  featured?: boolean
  compare: {
    processorOrEngine: string
    memoryOrSpeed: string
    storageOrDutyCycle: string
    displayOrFormat: string
    weightOrFootprint: string
    warrantyTerm: string
  }
  configurations: HardwareConfigOption[]
  finishes: { name: string; hex: string; available: boolean }[]
}

export interface SoftwareSolution {
  slug: "oracle" | "sap" | "xero"
  code: string
  name: string
  tagline: string
  hook: string
  headline: string
  bestFor: string
  employeeRange: string
  typicalTimeline: string
  startingNote: string
  image: string
  caption: string
  overview: string
  bottlenecksSolved: string[]
  roiMetrics: { value: string; label: string; detail: string }[]
  deliverables: { phase: string; title: string; items: string[] }[]
  migrationNote: string
  trainingNote: string
  certifications: string[]
}

export interface SmartLivingKit {
  /** Present only for live products: the whole-shilling amounts charged by M-Pesa. */
  priceKes?: number
  installationKes?: number
  installationFee?: number
  inStock?: boolean
  id: string
  sku: string
  name: string
  category: "Lighting" | "Security" | "Climate" | "Full Residence"
  price: number
  headline: string
  summary: string
  coverage: string
  installDays: string
  image: string
  caption: string
  includes: string[]
  wiringNote: string
}

export interface CaseStudy {
  id: string
  client: string
  sector: string
  location: string
  headline: string
  metric: string
  metricLabel: string
  secondaryMetric: string
  secondaryLabel: string
  summary: string
  scope: string[]
}

export const hardwareProducts: HardwareProduct[] = [
  // ── Laptops (4 distinct photos) ──────────────────────────────────────────────
  {
    id: "macbook-pro-16",
    sku: "EX-LT-1601",
    name: 'MacBook Pro 16"',
    shortTag: "M3 Pro · 32GB RAM",
    shortBenefit: "Compile and render without fan noise.",
    headline: 'MacBook Pro 16" — Compile, render, and multitask silently.',
    price: 1949,
    category: "Laptops",
    subcategory: "Workstations",
    image: "/images/prod-macbook-pro.png",
    caption: 'MacBook Pro 16" — tested pre-delivery with 3-year local swap cover.',
    summary: '32GB memory, 1TB SSD, 16.2" XDR display, 22-hour battery.',
    whoItIsFor: "For engineers, finance teams, and designers running heavy workloads daily.",
    specBenefits: [
      { label: "Memory", value: "32GB Unified Memory", benefit: "Run large spreadsheets, design files, and ERP tabs with zero lag." },
      { label: "Battery", value: "22-hour cell", benefit: "Work a full travel day unplugged without hunting for outlets." },
      { label: "Display", value: '16.2" XDR Panel', benefit: "Crisp tables and color-accurate layouts indoors or outdoors." },
      { label: "Ports", value: "3x Thunderbolt 4, HDMI, SDXC", benefit: "Plug into dual 4K monitors without plastic dongles." },
    ],
    riskReversal: "Delivered updated and ready to sign in. Backed by 3-year local warranty.",
    installationFee: 95,
    installationLabel: "Device imaging, migration & security baseline",
    deliveryWindow: "2–3 business days",
    warranty: "3-Year Local On-Site",
    slaTier: "24h swap unit",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "M3 Pro 12-Core",
      memoryOrSpeed: "32GB Unified",
      storageOrDutyCycle: "1TB NVMe SSD",
      displayOrFormat: '16.2" Liquid Retina XDR',
      weightOrFootprint: "2.14 kg",
      warrantyTerm: "3-Year On-Site",
    },
    configurations: [
      { label: "32GB / 1TB SSD", priceDelta: 0, available: true },
      { label: "64GB / 2TB SSD", priceDelta: 650, available: true },
    ],
    finishes: [
      { name: "Space Gray", hex: "#6E7075", available: true },
      { name: "Silver", hex: "#E2E3E5", available: true },
    ],
  },
  {
    id: "dell-latitude-7450",
    sku: "EX-LT-1450",
    name: "Dell Latitude 7450",
    shortTag: "Business · Windows Pro",
    shortBenefit: "Commercial fleet standard for growing teams.",
    headline: "Dell Latitude 7450 — Fast, repairable, ready for ERP teams.",
    price: 1649,
    category: "Laptops",
    subcategory: "Business Laptops",
    image: "/images/prod-laptop-thinkpad.jpg",
    caption: "Dell Latitude 7450 — matte anti-glare screen and TPM 2.0 security.",
    summary: "16GB DDR5, 512GB NVMe, Windows 11 Pro, fingerprint reader.",
    whoItIsFor: "For accounting, operations, and multi-branch teams standardizing on Windows.",
    specBenefits: [
      { label: "Memory", value: "16GB DDR5", benefit: "Smooth multitasking across Xero, SAP client, Excel, and video calls." },
      { label: "Security", value: "TPM 2.0 + Fingerprint", benefit: "Meets corporate audit rules for encrypted finance logins." },
      { label: "Service", value: "User-replaceable battery", benefit: "Fast local repairs without losing machines for weeks." },
    ],
    riskReversal: "Pre-configured for corporate domains with 3-year local swap support.",
    installationFee: 110,
    installationLabel: "Domain join, Office & VPN setup",
    deliveryWindow: "2 business days",
    warranty: "3-Year Business Support",
    slaTier: "24h swap unit",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "Intel Core Ultra 7",
      memoryOrSpeed: "16GB DDR5",
      storageOrDutyCycle: "512GB NVMe SSD",
      displayOrFormat: '14" FHD+ Anti-Glare',
      weightOrFootprint: "1.33 kg",
      warrantyTerm: "3-Year Business",
    },
    configurations: [
      { label: "16GB / 512GB SSD", priceDelta: 0, available: true },
      { label: "32GB / 1TB SSD", priceDelta: 380, available: true },
    ],
    finishes: [
      { name: "Titan Gray", hex: "#595C62", available: true },
      { name: "Carbon Black", hex: "#1F2024", available: true },
    ],
  },
  {
    id: "macbook-air-m2",
    sku: "EX-LT-1302",
    name: "MacBook Air M2",
    shortTag: "1.24 kg · Fanless",
    shortBenefit: "Full workweek travel speed at 1.24 kg.",
    headline: "MacBook Air M2 — Silent, light, built for executive travel.",
    price: 1199,
    category: "Laptops",
    subcategory: "Executive Ultrabooks",
    image: "/images/prod-macbook-air.png",
    caption: "MacBook Air M2 — midnight anodized aluminum with 18-hour battery.",
    summary: "16GB memory, 512GB SSD, 13.6\" display, completely silent.",
    whoItIsFor: "For directors and consultants who split their week between flights and meetings.",
    specBenefits: [
      { label: "Weight", value: "1.24 kg chassis", benefit: "Carry effortlessly in any slim bag all day." },
      { label: "Acoustics", value: "Fanless design", benefit: "Zero cooling noise during quiet client calls." },
      { label: "Battery", value: "18-hour runtime", benefit: "Skip the power brick on overnight trips." },
    ],
    riskReversal: "Ships sealed or pre-imaged with 2-year local hardware replacement.",
    installationFee: 95,
    installationLabel: "Email, cloud drive & MFA setup",
    deliveryWindow: "1–2 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "48h courier swap",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "Apple M2 8-Core",
      memoryOrSpeed: "16GB Unified",
      storageOrDutyCycle: "512GB SSD",
      displayOrFormat: '13.6" Liquid Retina',
      weightOrFootprint: "1.24 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "16GB / 512GB SSD", priceDelta: 0, available: true },
      { label: "24GB / 1TB SSD", priceDelta: 420, available: true },
    ],
    finishes: [
      { name: "Midnight", hex: "#2A303C", available: true },
      { name: "Starlight", hex: "#EFEAE0", available: true },
      { name: "Silver", hex: "#D6D8DC", available: true },
    ],
  },
  {
    id: "studiobook-15-pro",
    sku: "EX-LT-1508",
    name: 'StudioBook 15" Aluminum',
    shortTag: "15.6\" · Full Desk Power",
    shortBenefit: "Big screen clarity for finance and design.",
    headline: 'StudioBook 15" — Wide workspace for spreadsheets and CAD.',
    price: 1899,
    category: "Laptops",
    subcategory: "Workstations",
    image: "/images/prod-laptop-surface.jpg",
    caption: 'StudioBook 15" — precision machined chassis with full numeric spacing.',
    summary: "32GB DDR5, 1TB SSD, 15.6\" matte screen, machined aluminum.",
    whoItIsFor: "For analysts and architects who prefer one generous laptop over carrying an external screen.",
    specBenefits: [
      { label: "Workspace", value: '15.6" calibrated screen', benefit: "View full multi-column ledgers without horizontal scrolling." },
      { label: "Speed", value: "32GB DDR5 RAM", benefit: "Switch between reporting dashboards and browser apps instantly." },
      { label: "Build", value: "CNC aluminum deck", benefit: "Stays rigid and cool through years of daily desk use." },
    ],
    riskReversal: "Backed by 3-year Exotronics bench warranty and fast swap option.",
    installationFee: 120,
    installationLabel: "Software suite & backup configuration",
    deliveryWindow: "2–3 business days",
    warranty: "3-Year Local Warranty",
    slaTier: "24h swap unit",
    inStock: true,
    compare: {
      processorOrEngine: "14-Core Pro CPU",
      memoryOrSpeed: "32GB DDR5",
      storageOrDutyCycle: "1TB NVMe SSD",
      displayOrFormat: '15.6" 2.8K Matte IPS',
      weightOrFootprint: "1.76 kg",
      warrantyTerm: "3-Year Local",
    },
    configurations: [
      { label: "32GB / 1TB SSD", priceDelta: 0, available: true },
      { label: "64GB / 2TB SSD", priceDelta: 590, available: true },
    ],
    finishes: [
      { name: "Brushed Silver", hex: "#D1D3D6", available: true },
    ],
  },

  // ── Printers (2 exact real photos) ───────────────────────────────────────────
  {
    id: "hp-color-laser-mfp",
    sku: "EX-PR-1780",
    name: "HP Color Laser MFP 178nw",
    shortTag: "Print · Scan · Copy",
    shortBenefit: "Crisp color invoices with zero ink clogs.",
    headline: "HP Color Laser MFP 178nw — Reliable color laser for busy offices.",
    price: 689,
    category: "Printers",
    subcategory: "Commercial Laser",
    image: "/images/prod-printer-office.jpg",
    caption: "HP Color Laser MFP 178nw — compact laser engine with Wi-Fi and Ethernet.",
    summary: "Color laser MFP, flatbed scan/copy, Ethernet + Wi-Fi, 20,000-page cycle.",
    whoItIsFor: "For small-to-mid offices replacing messy inkjets that dry out between prints.",
    specBenefits: [
      { label: "Laser Engine", value: "Dry toner technology", benefit: "No clogged printheads even after days of idle time." },
      { label: "Multi-Function", value: "Print, scan, and copy", benefit: "Digitize signed contracts straight into Xero or email." },
      { label: "Connectivity", value: "Ethernet, Wi-Fi & AirPrint", benefit: "Every laptop and phone on the office network prints cleanly." },
    ],
    riskReversal: "Ships with starter toners and 2-year local technician support.",
    installationFee: 120,
    installationLabel: "Network queue & scan-to-email setup",
    deliveryWindow: "2–3 business days",
    warranty: "2-Year On-Site SLA",
    slaTier: "Next-day engineer",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "Color Laser MFP",
      memoryOrSpeed: "18 ppm Mono / 4 ppm Color",
      storageOrDutyCycle: "20,000 pages / month",
      displayOrFormat: "A4 / Letter / Legal",
      weightOrFootprint: "40.6 x 36.3 x 28.9 cm",
      warrantyTerm: "2-Year On-Site",
    },
    configurations: [
      { label: "Standard Unit + Starter Toners", priceDelta: 0, available: true },
      { label: "+ Full Extra CMYK Toner Set", priceDelta: 240, available: true },
    ],
    finishes: [
      { name: "Office White & Slate", hex: "#E6E6E8", available: true },
    ],
  },
  {
    id: "archplot-t36-large-format",
    sku: "EX-PR-3600",
    name: 'ArchPlot T36 Wide-Format',
    shortTag: '36" Blueprints · CAD',
    shortBenefit: "Prints sharp 36-inch blueprints in 24 seconds.",
    headline: 'ArchPlot T36 — Print A1 architectural sets in house.',
    price: 1790,
    category: "Printers",
    subcategory: "Large Format",
    image: "/images/printer-large-format.jpg",
    caption: "ArchPlot T36 — true-to-scale 0.02mm CAD lines on bond and vellum.",
    summary: '36" dual roll feed, 24s A1 print, pigment inks, built-in stacker.',
    whoItIsFor: "For architecture studios and engineering firms cutting external print shop bills.",
    specBenefits: [
      { label: "Accuracy", value: "±0.1% line precision", benefit: "Structural dimensions stay exact across multi-sheet permit sets." },
      { label: "Speed", value: "24s per A1 sheet", benefit: "Print revised drawings right before heading to site." },
      { label: "Ink", value: "Pigment matte black", benefit: "Plans stay readable outdoors in damp site conditions." },
    ],
    riskReversal: "Delivered with room placement, calibration test sheet, and 2-year printhead cover.",
    installationFee: 250,
    installationLabel: "Studio assembly, calibration & CAD driver install",
    deliveryWindow: "5–7 business days",
    warranty: "2-Year On-Site + Printhead",
    slaTier: "Next-day engineer",
    inStock: true,
    compare: {
      processorOrEngine: "6-Channel Pigment Plotter",
      memoryOrSpeed: "24 sec / A1 sheet",
      storageOrDutyCycle: "350+ rolls / year",
      displayOrFormat: '36" Dual Roll + Cut',
      weightOrFootprint: "139 x 70 x 106 cm",
      warrantyTerm: "2-Year On-Site",
    },
    configurations: [
      { label: '36" Plotter + Basket', priceDelta: 0, available: true },
      { label: "+ Flat Stacker & Ink Kit", priceDelta: 840, available: true },
    ],
    finishes: [
      { name: "Slate Steel", hex: "#434952", available: true },
    ],
  },

  // ── Displays & Tablets (3 distinct exact photos) ─────────────────────────────
  {
    id: "studio-monitor-4k-32",
    sku: "EX-DP-3200",
    name: 'Studio 4K Monitor 32"',
    shortTag: "4K IPS · 90W USB-C",
    shortBenefit: "One cable powers your laptop and 4K desk.",
    headline: 'Studio 4K Monitor 32" — Crisp text, one USB-C cable.',
    price: 899,
    category: "Displays & Tablets",
    subcategory: "Monitors",
    image: "/images/prod-studio-monitor.png",
    caption: 'Studio 4K Monitor 32" — anti-glare IPS panel with 99% DCI-P3 color.',
    summary: '32" 4K UHD (3840x2160), 90W USB-C PD, brushed metal stand.',
    whoItIsFor: "For executives, developers, and designers upgrading from cramped laptop screens.",
    specBenefits: [
      { label: "One-Cable Desk", value: "90W USB-C Power Delivery", benefit: "Charge your laptop and transmit 4K video with one cord." },
      { label: "Color", value: "99% DCI-P3, 10-bit", benefit: "Accurate charts, photography, and client decks." },
      { label: "Panel", value: "Anti-glare 32\" IPS", benefit: "Read side-by-side spreadsheets comfortably all day." },
    ],
    riskReversal: "Zero-dead-pixel guarantee with 3-year advance replacement.",
    installationFee: 65,
    installationLabel: "Desk arm mounting & color calibration",
    deliveryWindow: "2–3 business days",
    warranty: "3-Year Advance Swap",
    slaTier: "Next-day dispatch",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "IPS Anti-Glare Panel",
      memoryOrSpeed: "60Hz · 5ms",
      storageOrDutyCycle: "90W USB-C + HDMI 2.1",
      displayOrFormat: '32" 4K (3840x2160)',
      weightOrFootprint: "71.4 x 42.1 cm",
      warrantyTerm: "3-Year Advance Swap",
    },
    configurations: [
      { label: '32" 4K + Desk Stand', priceDelta: 0, available: true },
      { label: "+ Articulating Monitor Arm", priceDelta: 140, available: true },
    ],
    finishes: [
      { name: "Matte Black", hex: "#1B1C20", available: true },
      { name: "Silver", hex: "#D6D8DC", available: true },
    ],
  },
  {
    id: "ipad-pro-129",
    sku: "EX-TB-1290",
    name: 'iPad Pro 12.9"',
    shortTag: "M2 · XDR Display",
    shortBenefit: "Present floor plans and sign approvals anywhere.",
    headline: 'iPad Pro 12.9" — Boardroom presentations in tablet form.',
    price: 1099,
    category: "Displays & Tablets",
    subcategory: "Tablets",
    image: "/images/prod-ipad-pro.png",
    caption: 'iPad Pro 12.9" — paired with optional Apple Pencil for markup.',
    summary: "M2 chip, Liquid Retina XDR, Thunderbolt port, Pencil ready.",
    whoItIsFor: "For directors, architects, and field auditors reviewing drawings on the move.",
    specBenefits: [
      { label: "Performance", value: "Apple M2 chip", benefit: "Opens heavy PDF permit sets and ERP dashboards instantly." },
      { label: "Display", value: '12.9" XDR ProMotion', benefit: "Bright, fluid scrolling during live client reviews." },
      { label: "Expansion", value: "Thunderbolt / USB-4", benefit: "Plug straight into conference room 4K projectors." },
    ],
    riskReversal: "2-year local warranty with optional MDM corporate enrollment.",
    installationFee: 55,
    installationLabel: "MDM setup & enterprise apps",
    deliveryWindow: "1–2 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "48h swap unit",
    inStock: true,
    compare: {
      processorOrEngine: "Apple M2",
      memoryOrSpeed: "8GB / 16GB RAM",
      storageOrDutyCycle: "256GB / 512GB / 1TB",
      displayOrFormat: '12.9" XDR 120Hz',
      weightOrFootprint: "0.68 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "256GB Wi-Fi", priceDelta: 0, available: true },
      { label: "512GB Wi-Fi + Cellular", priceDelta: 340, available: true },
    ],
    finishes: [
      { name: "Space Gray", hex: "#686A70", available: true },
      { name: "Silver", hex: "#E1E2E5", available: true },
    ],
  },
  {
    id: "samsung-tab-s9",
    sku: "EX-TB-0900",
    name: "Galaxy Tab S9",
    shortTag: "IP68 · S Pen Included",
    shortBenefit: "Dust and water resistant for site inspections.",
    headline: "Galaxy Tab S9 — Rugged AMOLED tablet with S Pen in the box.",
    price: 799,
    category: "Displays & Tablets",
    subcategory: "Tablets",
    image: "/images/prod-galaxy-tab.png",
    caption: "Galaxy Tab S9 — IP68 rated chassis with magnetic S Pen stylus.",
    summary: '11" Dynamic AMOLED 2X, Snapdragon 8 Gen 2, IP68 sealed.',
    whoItIsFor: "For warehouse managers, site supervisors, and field sales teams.",
    specBenefits: [
      { label: "Protection", value: "IP68 dust & water rating", benefit: "Works reliably inside dusty warehouses or rainy job sites." },
      { label: "Stylus", value: "S Pen included", benefit: "Annotate photos and capture signatures right on the glass." },
      { label: "Screen", value: "120Hz AMOLED", benefit: "Sharp barcode sheets and floor plans outdoors." },
    ],
    riskReversal: "2-year local warranty. Ready for immediate dispatch.",
    installationFee: 55,
    installationLabel: "Field app provisioning",
    deliveryWindow: "2 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "48h swap unit",
    inStock: true,
    compare: {
      processorOrEngine: "Snapdragon 8 Gen 2",
      memoryOrSpeed: "8GB / 12GB RAM",
      storageOrDutyCycle: "128GB / 256GB",
      displayOrFormat: '11" AMOLED 120Hz',
      weightOrFootprint: "0.49 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "128GB / 8GB RAM", priceDelta: 0, available: true },
      { label: "256GB / 12GB RAM", priceDelta: 120, available: true },
    ],
    finishes: [
      { name: "Graphite", hex: "#43454B", available: true },
      { name: "Beige", hex: "#D7CAB5", available: true },
    ],
  },

  // ── Mobile & Audio (5 distinct exact photos) ─────────────────────────────────
  {
    id: "iphone-17-pro",
    sku: "EX-MB-1701",
    name: "iPhone 17 Pro",
    shortTag: "Titanium · A19 Pro",
    shortBenefit: "Executive mobile power with all-day battery.",
    headline: "iPhone 17 Pro — Grade-5 titanium, A19 Pro, enterprise ready.",
    price: 1099,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/images/prod-iphone-17-pro.png",
    caption: "iPhone 17 Pro — brushed natural titanium frame with ProMotion display.",
    summary: "256GB storage, A19 Pro chip, 48MP triple camera, USB-C.",
    whoItIsFor: "For executives and client-facing leaders needing dependable all-day comms.",
    specBenefits: [
      { label: "Build", value: "Grade-5 titanium", benefit: "Stronger frame with noticeably lighter pocket weight." },
      { label: "Speed", value: "A19 Pro chip", benefit: "Handles heavy mail, Slack, PDF markup, and 4K capture smoothly." },
      { label: "Battery", value: "Full-day endurance", benefit: "Lasts from early airport departure through evening dinner." },
    ],
    riskReversal: "Factory unlocked. Optional corporate data transfer available.",
    installationFee: 45,
    installationLabel: "Device migration & corporate email setup",
    deliveryWindow: "1–2 business days",
    warranty: "1-Year Apple + Local Care",
    slaTier: "Next-day support",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "A19 Pro",
      memoryOrSpeed: "120Hz ProMotion",
      storageOrDutyCycle: "256GB / 512GB / 1TB",
      displayOrFormat: '6.3" Super Retina XDR',
      weightOrFootprint: "0.19 kg",
      warrantyTerm: "1-Year + Local Care",
    },
    configurations: [
      { label: "256GB Unlocked", priceDelta: 0, available: true },
      { label: "512GB Unlocked", priceDelta: 200, available: true },
      { label: "1TB Unlocked", priceDelta: 400, available: true },
    ],
    finishes: [
      { name: "Natural Titanium", hex: "#9E978E", available: true },
      { name: "Black Titanium", hex: "#28292D", available: true },
      { name: "White Titanium", hex: "#ECE9E3", available: true },
    ],
  },
  {
    id: "galaxy-s23-ultra",
    sku: "EX-MB-2300",
    name: "Galaxy S23 Ultra",
    shortTag: "200MP · Built-in S Pen",
    shortBenefit: "Take notes and scan site details on one phone.",
    headline: "Galaxy S23 Ultra — Built-in S Pen and 200MP documentation.",
    price: 1199,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/images/prod-galaxy-s23.png",
    caption: "Galaxy S23 Ultra — armor aluminum chassis with integrated S Pen.",
    summary: "256GB storage, built-in S Pen, 6.8\" 120Hz AMOLED, 5,000mAh.",
    whoItIsFor: "For field engineers and Android-first leadership teams.",
    specBenefits: [
      { label: "Camera", value: "200MP sensor", benefit: "Capture serial tags, cracks, and site plans sharp enough to zoom." },
      { label: "Notes", value: "Integrated S Pen", benefit: "Jot call notes directly on the lock screen without unlocking." },
      { label: "Battery", value: "5,000mAh cell", benefit: "Reliable power through 12-hour travel days." },
    ],
    riskReversal: "Factory unlocked with 2-year local warranty.",
    installationFee: 45,
    installationLabel: "Android Enterprise enrollment",
    deliveryWindow: "2 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "48h swap unit",
    inStock: true,
    compare: {
      processorOrEngine: "Snapdragon 8 Gen 2",
      memoryOrSpeed: "8GB / 12GB RAM",
      storageOrDutyCycle: "256GB / 512GB",
      displayOrFormat: '6.8" AMOLED 120Hz',
      weightOrFootprint: "0.23 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "256GB / 8GB RAM", priceDelta: 0, available: true },
      { label: "512GB / 12GB RAM", priceDelta: 180, available: true },
    ],
    finishes: [
      { name: "Phantom Black", hex: "#1B1C1E", available: true },
      { name: "Cream", hex: "#EFEAE0", available: true },
    ],
  },
  {
    id: "sony-wh1000xm5",
    sku: "EX-AU-1005",
    name: "Sony WH-1000XM5",
    shortTag: "ANC · 30h Battery",
    shortBenefit: "Block office chatter and airplane hum instantly.",
    headline: "Sony WH-1000XM5 — Clear calls in open offices and airports.",
    price: 349,
    category: "Mobile & Audio",
    subcategory: "Headsets",
    image: "/images/prod-headset-anc.png",
    caption: "Sony WH-1000XM5 — eight microphones isolate your voice on calls.",
    summary: "Dual-device Bluetooth, 30-hour battery, 3-minute quick charge.",
    whoItIsFor: "For remote teams, consultants, and frequent flyers.",
    specBenefits: [
      { label: "Noise Canceling", value: "8-mic ANC array", benefit: "Stay focused in busy open-plan offices and flights." },
      { label: "Multipoint", value: "2 devices at once", benefit: "Jump smoothly from laptop video call to phone." },
      { label: "Battery", value: "30-hour runtime", benefit: "3-minute USB-C charge yields 3 hours of listening." },
    ],
    riskReversal: "2-year local replacement warranty.",
    installationFee: 0,
    installationLabel: "Plug-and-play ready",
    deliveryWindow: "1–2 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "Next-day dispatch",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "Dual ANC Processors",
      memoryOrSpeed: "30h Battery Life",
      storageOrDutyCycle: "Multipoint Bluetooth 5.2",
      displayOrFormat: "Over-Ear Closed Back",
      weightOrFootprint: "0.25 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "Standard + Hard Case", priceDelta: 0, available: true },
    ],
    finishes: [
      { name: "Matte Black", hex: "#1B1C1F", available: true },
      { name: "Platinum Silver", hex: "#D6D5D2", available: true },
    ],
  },
  {
    id: "airpods-pro-2",
    sku: "EX-AU-0200",
    name: "AirPods Pro (2nd Gen)",
    shortTag: "Pocket ANC · USB-C",
    shortBenefit: "Pocket-sized noise canceling for daily calls.",
    headline: "AirPods Pro 2 — Clear voice pickup in a 50-gram case.",
    price: 249,
    category: "Mobile & Audio",
    subcategory: "Headsets",
    image: "/images/prod-earbuds-pro.png",
    caption: "AirPods Pro 2 — active noise canceling and adaptive transparency.",
    summary: "H2 chip, IPX4 sweat resistant, 30h total case battery.",
    whoItIsFor: "For iPhone and MacBook users moving constantly between rooms.",
    specBenefits: [
      { label: "Transparency", value: "Adaptive mode", benefit: "Hear colleagues speak without pulling out an earbud." },
      { label: "Battery", value: "30h with case", benefit: "Charges cleanly over USB-C or MagSafe." },
      { label: "Fit", value: "4 silicone ear tips", benefit: "Sealed comfort on long back-to-back calls." },
    ],
    riskReversal: "Genuine serialized stock with 1-year warranty.",
    installationFee: 0,
    installationLabel: "Instant pairing",
    deliveryWindow: "1–2 business days",
    warranty: "1-Year Warranty",
    slaTier: "Next-day dispatch",
    inStock: true,
    compare: {
      processorOrEngine: "Apple H2",
      memoryOrSpeed: "30h Total w/ Case",
      storageOrDutyCycle: "IPX4 Rated",
      displayOrFormat: "In-Ear Sealed",
      weightOrFootprint: "0.05 kg",
      warrantyTerm: "1-Year Warranty",
    },
    configurations: [
      { label: "USB-C MagSafe Case", priceDelta: 0, available: true },
    ],
    finishes: [
      { name: "White", hex: "#F4F4F6", available: true },
    ],
  },
  {
    id: "apple-watch-s8",
    sku: "EX-WR-0800",
    name: "Apple Watch Series 8",
    shortTag: "Always-On · Alerts",
    shortBenefit: "Never miss urgent client or server alerts.",
    headline: "Apple Watch Series 8 — Discreet alerts right on your wrist.",
    price: 399,
    category: "Mobile & Audio",
    subcategory: "Wearables",
    image: "/images/prod-watch.png",
    caption: "Apple Watch Series 8 — always-on Retina display with 50m water resistance.",
    summary: "41mm or 45mm aluminum case, Crash Detection, 18h battery.",
    whoItIsFor: "For leaders and IT leads who stay reachable away from their desk.",
    specBenefits: [
      { label: "Glanceable", value: "Always-On Retina", benefit: "Check calendar invites quietly during meetings." },
      { label: "Safety", value: "Crash & Fall Detection", benefit: "Automatic SOS routing while traveling solo." },
      { label: "Durability", value: "50m water resistance", benefit: "Built for everyday wear indoors and out." },
    ],
    riskReversal: "Genuine stock with 1-year warranty.",
    installationFee: 0,
    installationLabel: "Pairs in 2 minutes",
    deliveryWindow: "1–2 business days",
    warranty: "1-Year Warranty",
    slaTier: "Next-day dispatch",
    inStock: true,
    compare: {
      processorOrEngine: "S8 SiP Dual-Core",
      memoryOrSpeed: "18h Battery",
      storageOrDutyCycle: "50m Water Resistant",
      displayOrFormat: "41mm / 45mm OLED",
      weightOrFootprint: "0.04 kg",
      warrantyTerm: "1-Year Warranty",
    },
    configurations: [
      { label: "41mm GPS", priceDelta: 0, available: true },
      { label: "45mm GPS + Cellular", priceDelta: 120, available: true },
    ],
    finishes: [
      { name: "Midnight", hex: "#2A303C", available: true },
      { name: "Starlight", hex: "#EDE8DE", available: true },
    ],
  },

  // ── Smart & Power (2 distinct exact photos) ──────────────────────────────────
  // ── Added Dec 2026: mid-range phones, laptop and tablet ─────────────────────
  {
    id: "iphone-17-pro-max",
    sku: "EX-MB-1702",
    name: "iPhone 17 Pro Max",
    shortTag: "6.9\" · A19 Pro",
    shortBenefit: "The biggest iPhone screen with the longest battery.",
    headline: "iPhone 17 Pro Max — large-screen flagship for all-day work.",
    price: 1199,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_17_pro_max.png",
    caption: "iPhone 17 Pro Max — titanium frame with 6.9\" ProMotion display.",
    summary: "256GB storage, A19 Pro chip, 48MP triple camera, USB-C.",
    whoItIsFor: "For leaders who read, review and present from their phone.",
    specBenefits: [
      {
        label: "Display",
        value: "6.9\" Super Retina XDR",
        benefit: "More of every document, sheet and slide without zooming.",
      },
      {
        label: "Speed",
        value: "A19 Pro chip",
        benefit: "Heavy apps, 4K video and calls stay smooth.",
      },
      {
        label: "Battery",
        value: "Pro Max endurance",
        benefit: "Comfortably lasts long travel and site days.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 45,
    installationLabel: "Device migration & corporate email setup",
    deliveryWindow: "1–2 business days",
    warranty: "1-Year Apple + Local Care",
    slaTier: "Next-day support",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "A19 Pro",
      memoryOrSpeed: "120Hz ProMotion",
      storageOrDutyCycle: "256GB",
      displayOrFormat: "6.9\" Super Retina XDR",
      weightOrFootprint: "0.23 kg",
      warrantyTerm: "1-Year + Local Care",
    },
    configurations: [
      {
        label: "256GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Deep Titanium",
        hex: "#3B3A38",
        available: true,
      },
    ],
  },
  {
    id: "iphone-16-pro",
    sku: "EX-MB-1601",
    name: "iPhone 16 Pro",
    shortTag: "Titanium · A18 Pro",
    shortBenefit: "Flagship camera and speed at a lower price.",
    headline: "iPhone 16 Pro — pro cameras and titanium build, one generation back.",
    price: 899,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_16_pro.png",
    caption: "iPhone 16 Pro — Desert Titanium finish.",
    summary: "128GB storage, A18 Pro chip, 48MP triple camera with 5x telephoto, USB-C.",
    whoItIsFor: "For professionals who want Pro features without the newest-model premium.",
    specBenefits: [
      {
        label: "Camera",
        value: "48MP + 5x telephoto",
        benefit: "Sharp site photos and documents from a distance.",
      },
      {
        label: "Speed",
        value: "A18 Pro chip",
        benefit: "Fast for mail, video calls and editing on the go.",
      },
      {
        label: "Build",
        value: "Titanium frame",
        benefit: "Light and durable for daily carry.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 45,
    installationLabel: "Device migration & corporate email setup",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Next-day support",
    inStock: true,
    compare: {
      processorOrEngine: "A18 Pro",
      memoryOrSpeed: "120Hz ProMotion",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "6.3\" Super Retina XDR",
      weightOrFootprint: "0.20 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Desert Titanium",
        hex: "#BFA48F",
        available: true,
      },
    ],
  },
  {
    id: "iphone-15-pro",
    sku: "EX-MB-1501",
    name: "iPhone 15 Pro",
    shortTag: "Titanium · USB-C",
    shortBenefit: "Pro iPhone with USB-C at a mid-range price.",
    headline: "iPhone 15 Pro — titanium, USB-C and a 48MP camera.",
    price: 749,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_15_pro.png",
    caption: "iPhone 15 Pro — Natural Titanium finish.",
    summary: "128GB storage, A17 Pro chip, 48MP triple camera, USB-C.",
    whoItIsFor: "For teams standardising on iPhone with one charger for laptop and phone.",
    specBenefits: [
      {
        label: "Port",
        value: "USB-C",
        benefit: "Charge from the same cable as your laptop.",
      },
      {
        label: "Camera",
        value: "48MP main",
        benefit: "Clear photos of receipts, whiteboards and sites.",
      },
      {
        label: "Build",
        value: "Titanium frame",
        benefit: "Lighter than earlier steel Pro models.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 45,
    installationLabel: "Device migration & corporate email setup",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Next-day support",
    inStock: true,
    compare: {
      processorOrEngine: "A17 Pro",
      memoryOrSpeed: "120Hz ProMotion",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "6.1\" Super Retina XDR",
      weightOrFootprint: "0.19 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Natural Titanium",
        hex: "#A8A39B",
        available: true,
      },
    ],
  },
  {
    id: "iphone-13-pro",
    sku: "EX-MB-1302",
    name: "iPhone 13 Pro",
    shortTag: "ProMotion · Triple camera",
    shortBenefit: "Pro display and cameras on a budget.",
    headline: "iPhone 13 Pro — 120Hz ProMotion and triple camera, great value.",
    price: 549,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_13_pro.png",
    caption: "iPhone 13 Pro — Sierra Blue finish.",
    summary: "128GB storage, A15 Bionic, triple 12MP camera, 120Hz display.",
    whoItIsFor: "For staff who need a dependable iPhone with a smooth display at a lower cost.",
    specBenefits: [
      {
        label: "Display",
        value: "120Hz ProMotion",
        benefit: "Smooth scrolling through mail and documents.",
      },
      {
        label: "Camera",
        value: "Triple 12MP",
        benefit: "Wide, ultra-wide and 3x telephoto for any shot.",
      },
      {
        label: "Speed",
        value: "A15 Bionic",
        benefit: "Still quick for everyday business apps.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 30,
    installationLabel: "Device setup & data transfer",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "A15 Bionic",
      memoryOrSpeed: "120Hz ProMotion",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "6.1\" Super Retina XDR",
      weightOrFootprint: "0.20 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Sierra Blue",
        hex: "#9BB5CE",
        available: true,
      },
    ],
  },
  {
    id: "iphone-13",
    sku: "EX-MB-1301",
    name: "iPhone 13",
    shortTag: "A15 Bionic · Dual camera",
    shortBenefit: "A reliable everyday iPhone at an easy price.",
    headline: "iPhone 13 — fast, dependable and affordable.",
    price: 449,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_13.png",
    caption: "iPhone 13 — Starlight finish.",
    summary: "128GB storage, A15 Bionic, dual 12MP camera, 6.1\" OLED display.",
    whoItIsFor: "For teams issuing iPhones to staff on a sensible budget.",
    specBenefits: [
      {
        label: "Speed",
        value: "A15 Bionic",
        benefit: "Smooth for calls, chat, mail and banking apps.",
      },
      {
        label: "Display",
        value: "6.1\" OLED",
        benefit: "Bright and readable outdoors.",
      },
      {
        label: "Battery",
        value: "All-day battery",
        benefit: "Gets through a normal working day.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 30,
    installationLabel: "Device setup & data transfer",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "A15 Bionic",
      memoryOrSpeed: "60Hz OLED",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "6.1\" Super Retina XDR",
      weightOrFootprint: "0.17 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Starlight",
        hex: "#ECE6DA",
        available: true,
      },
    ],
  },
  {
    id: "iphone-13-mini",
    sku: "EX-MB-1300",
    name: "iPhone 13 mini",
    shortTag: "5.4\" · One-hand use",
    shortBenefit: "Full iPhone power in a pocket-sized body.",
    headline: "iPhone 13 mini — compact, light and easy to use one-handed.",
    price: 399,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_13_mini.png",
    caption: "iPhone 13 mini — Starlight finish.",
    summary: "128GB storage, A15 Bionic, dual 12MP camera, 5.4\" OLED display.",
    whoItIsFor: "For anyone who prefers a small, light phone.",
    specBenefits: [
      {
        label: "Size",
        value: "5.4\" display",
        benefit: "Fits small pockets and one hand.",
      },
      {
        label: "Speed",
        value: "A15 Bionic",
        benefit: "Same chip as the full-size iPhone 13.",
      },
      {
        label: "Weight",
        value: "0.14 kg",
        benefit: "Barely noticeable to carry.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 30,
    installationLabel: "Device setup & data transfer",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "A15 Bionic",
      memoryOrSpeed: "60Hz OLED",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "5.4\" Super Retina XDR",
      weightOrFootprint: "0.14 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Starlight",
        hex: "#ECE6DA",
        available: true,
      },
    ],
  },
  {
    id: "iphone-12",
    sku: "EX-MB-1201",
    name: "iPhone 12",
    shortTag: "A14 Bionic · 5G",
    shortBenefit: "The most affordable way into iPhone.",
    headline: "iPhone 12 — 5G, OLED display and dual camera at an entry price.",
    price: 349,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/iphone_12.png",
    caption: "iPhone 12 — (PRODUCT)RED finish.",
    summary: "64GB storage, A14 Bionic, dual 12MP camera, 6.1\" OLED, 5G.",
    whoItIsFor: "For first-time iPhone users and budget staff devices.",
    specBenefits: [
      {
        label: "Network",
        value: "5G ready",
        benefit: "Fast data where 5G is available.",
      },
      {
        label: "Display",
        value: "6.1\" OLED",
        benefit: "Sharp, bright screen for everyday use.",
      },
      {
        label: "Build",
        value: "Ceramic Shield front",
        benefit: "Tougher glass for daily drops.",
      },
    ],
    riskReversal: "Factory unlocked. Optional data transfer from your old phone.",
    installationFee: 30,
    installationLabel: "Device setup & data transfer",
    deliveryWindow: "1–2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "A14 Bionic",
      memoryOrSpeed: "60Hz OLED",
      storageOrDutyCycle: "64GB",
      displayOrFormat: "6.1\" Super Retina XDR",
      weightOrFootprint: "0.16 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "64GB Unlocked",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "(PRODUCT)RED",
        hex: "#C8102E",
        available: true,
      },
    ],
  },
  {
    id: "galaxy-s22",
    sku: "EX-MB-2200",
    name: "Galaxy S22",
    shortTag: "Compact flagship · 120Hz",
    shortBenefit: "Flagship Android in a compact size.",
    headline: "Galaxy S22 — compact Samsung flagship with a 120Hz display.",
    price: 449,
    category: "Mobile & Audio",
    subcategory: "Smartphones",
    image: "/samsung_s22.png",
    caption: "Galaxy S22 — Phantom White finish.",
    summary: "128GB storage, 8GB RAM, 50MP triple camera, 6.1\" 120Hz AMOLED.",
    whoItIsFor: "For Android users who want a flagship that fits in one hand.",
    specBenefits: [
      {
        label: "Display",
        value: "6.1\" 120Hz AMOLED",
        benefit: "Smooth and vivid, even in sunlight.",
      },
      {
        label: "Camera",
        value: "50MP triple camera",
        benefit: "Includes 3x optical zoom.",
      },
      {
        label: "Memory",
        value: "8GB RAM",
        benefit: "Keeps many apps open without reloading.",
      },
    ],
    riskReversal: "Factory unlocked. Optional Android Enterprise setup.",
    installationFee: 30,
    installationLabel: "Android setup & data transfer",
    deliveryWindow: "2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "Snapdragon 8 Gen 1 / Exynos 2200",
      memoryOrSpeed: "8GB RAM",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "6.1\" AMOLED 120Hz",
      weightOrFootprint: "0.17 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB / 8GB RAM",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Phantom White",
        hex: "#F2F2F0",
        available: true,
      },
    ],
  },
  {
    id: "macbook-air-15-m2",
    sku: "EX-LT-1502",
    name: "MacBook Air 15\" M2",
    shortTag: "15.3\" · Silent fanless",
    shortBenefit: "A big-screen MacBook that stays light and silent.",
    headline: "MacBook Air 15\" — a large display in a thin, fanless laptop.",
    price: 1299,
    category: "Laptops",
    subcategory: "Ultrabooks",
    image: "/images/laptop-ultrabook.png",
    caption: "MacBook Air 15\" — Midnight finish.",
    summary: "Apple M2, 8GB memory, 256GB SSD, 15.3\" Liquid Retina display, up to 18-hour battery.",
    whoItIsFor: "For managers and analysts who want more screen without a heavy laptop.",
    specBenefits: [
      {
        label: "Display",
        value: "15.3\" Liquid Retina",
        benefit: "Side-by-side documents without an external monitor.",
      },
      {
        label: "Battery",
        value: "Up to 18 hours",
        benefit: "A full working day unplugged.",
      },
      {
        label: "Design",
        value: "Fanless, 1.5 kg",
        benefit: "Silent in meetings and easy to carry.",
      },
    ],
    riskReversal: "Delivered updated and ready to sign in.",
    installationFee: 95,
    installationLabel: "Device setup, migration & security baseline",
    deliveryWindow: "2–3 business days",
    warranty: "Ask us about warranty",
    slaTier: "Next-day support",
    inStock: true,
    compare: {
      processorOrEngine: "Apple M2 8-Core",
      memoryOrSpeed: "8GB Unified",
      storageOrDutyCycle: "256GB SSD",
      displayOrFormat: "15.3\" Liquid Retina",
      weightOrFootprint: "1.51 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "8GB / 256GB SSD",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Midnight",
        hex: "#2E3642",
        available: true,
      },
    ],
  },
  {
    id: "galaxy-tab-s9-fe",
    sku: "EX-TB-0902",
    name: "Galaxy Tab S9 FE",
    shortTag: "10.9\" · S Pen included",
    shortBenefit: "An affordable tablet with a pen in the box.",
    headline: "Galaxy Tab S9 FE — water-resistant tablet with S Pen included.",
    price: 449,
    category: "Displays & Tablets",
    subcategory: "Tablets",
    image: "/samsung_tab_s9.png",
    caption: "Galaxy Tab S9 FE — slim aluminium tablet with S Pen.",
    summary: "128GB storage, 6GB RAM, 10.9\" 90Hz display, S Pen, IP68.",
    whoItIsFor: "For field forms, sign-offs, note-taking and training.",
    specBenefits: [
      {
        label: "Pen",
        value: "S Pen included",
        benefit: "Sign, annotate and sketch with no extra purchase.",
      },
      {
        label: "Durability",
        value: "IP68 water and dust",
        benefit: "Safe for site and outdoor use.",
      },
      {
        label: "Display",
        value: "10.9\" 90Hz",
        benefit: "Smooth for reading and forms.",
      },
    ],
    riskReversal: "Delivered set up with your accounts on request.",
    installationFee: 30,
    installationLabel: "Tablet setup & app install",
    deliveryWindow: "2 business days",
    warranty: "Ask us about warranty",
    slaTier: "Standard support",
    inStock: true,
    compare: {
      processorOrEngine: "Exynos 1380",
      memoryOrSpeed: "6GB RAM",
      storageOrDutyCycle: "128GB",
      displayOrFormat: "10.9\" TFT 90Hz",
      weightOrFootprint: "0.52 kg",
      warrantyTerm: "Ask us about warranty",
    },
    configurations: [
      {
        label: "128GB / 6GB RAM",
        priceDelta: 0,
        available: true,
      },
    ],
    finishes: [
      {
        name: "Gray",
        hex: "#6B6E73",
        available: true,
      },
    ],
  },
  {
    id: "smart-entry-lock-hub",
    sku: "EX-SL-410",
    name: "Smart Entry Lock & Hub",
    shortTag: "Keyless · Local Log",
    shortBenefit: "Control doors and view entry logs locally.",
    headline: "Smart Entry Lock & Hub — Keyless office or home entry.",
    price: 429,
    category: "Smart & Power",
    subcategory: "Smart Security",
    image: "/images/prod-smart-hub.jpg",
    caption: "Smart Entry Lock & Hub — encrypted cylinder lock with mobile access log.",
    summary: "Encrypted smart cylinder, mobile app control, auto-lock schedules.",
    whoItIsFor: "For modern residences, executive suites, and small studios.",
    specBenefits: [
      { label: "Access", value: "Timed digital keys", benefit: "Grant cleaners, couriers, or staff scheduled entry without spare keys." },
      { label: "Privacy", value: "Encrypted local log", benefit: "Know exactly who unlocked the door and when." },
      { label: "Fallback", value: "Physical key bypass", benefit: "Works reliably even if your phone battery dies." },
    ],
    riskReversal: "2-year local warranty. Optional locksmith installation available.",
    installationFee: 140,
    installationLabel: "On-site cylinder fitting & app pairing",
    deliveryWindow: "2–3 business days",
    warranty: "2-Year Local Warranty",
    slaTier: "48h support",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "AES-256 Encrypted Lock",
      memoryOrSpeed: "BLE + Local Hub Wi-Fi",
      storageOrDutyCycle: "12-mo AA Battery Life",
      displayOrFormat: "Euro / Deadbolt Compatible",
      weightOrFootprint: "0.78 kg",
      warrantyTerm: "2-Year Local",
    },
    configurations: [
      { label: "Lock + Local Bridge Hub", priceDelta: 0, available: true },
      { label: "+ Wireless Door Keypad", priceDelta: 85, available: true },
    ],
    finishes: [
      { name: "Brushed Nickel & Black", hex: "#2A2C30", available: true },
    ],
  },
  {
    id: "powerguard-rack-ups",
    sku: "EX-AC-920",
    name: "PowerGuard 2200VA UPS",
    shortTag: "Rack Backup · 1980W",
    shortBenefit: "Keeps servers and routers online through blackouts.",
    headline: "PowerGuard 2200VA — Pure sine-wave protection for critical racks.",
    price: 980,
    category: "Smart & Power",
    subcategory: "Power Protection",
    image: "/images/prod-ups-server.jpg",
    caption: "PowerGuard 2200VA — protects ERP servers, switches, and POS gateways.",
    summary: "2200VA / 1980W pure sine-wave, SNMP alerts, 2U rack or tower.",
    whoItIsFor: "For branches, clinics, and warehouses that cannot afford network dropouts.",
    specBenefits: [
      { label: "Clean Power", value: "Pure sine-wave output", benefit: "Prevents corrupted databases during sudden voltage dips." },
      { label: "Runtime", value: "42 min @ 500W load", benefit: "Bridge brief outages or trigger safe automated shutdowns." },
      { label: "Monitoring", value: "SNMP email/SMS alerts", benefit: "Alerts IT before a worn battery causes downtime." },
    ],
    riskReversal: "3-year chassis warranty and 2-year hot-swappable battery cover.",
    installationFee: 185,
    installationLabel: "Rack mounting & failover testing",
    deliveryWindow: "3–4 business days",
    warranty: "3-Year Chassis Warranty",
    slaTier: "Next-day engineer",
    inStock: true,
    compare: {
      processorOrEngine: "Pure Sine-Wave UPS",
      memoryOrSpeed: "2200VA / 1980W",
      storageOrDutyCycle: "42 min @ 500W Load",
      displayOrFormat: "2U Rack or Tower",
      weightOrFootprint: "24.5 kg",
      warrantyTerm: "3-Year Chassis",
    },
    configurations: [
      { label: "2200VA Base Unit", priceDelta: 0, available: true },
      { label: "+ External Battery Pack", priceDelta: 540, available: true },
    ],
    finishes: [
      { name: "Rack Black", hex: "#17191C", available: true },
    ],
  },
]

export const softwareSolutions: SoftwareSolution[] = [
  {
    slug: "xero",
    code: "SW-01",
    name: "Xero Setup & Migration",
    tagline: "Cloud Accounting",
    hook: "Clean books, live bank feeds, zero spreadsheet chaos.",
    headline: "Xero Setup & Migration — Clean books in 14 days.",
    bestFor: "Teams of 1–75 replacing spreadsheets or legacy desktop books.",
    employeeRange: "1–75 staff",
    typicalTimeline: "10–14 days",
    startingNote: "Fixed quote within 24 hours",
    image: "/images/enterprise-software-suite.jpg",
    caption: "Exotronics Xero team reconciles historical ledgers before cutover.",
    overview: "We clean your chart of accounts, migrate up to 5 years of history, connect live bank feeds, and train your bookkeepers hands-on.",
    bottlenecksSolved: [
      "5-day manual month-end close",
      "Duplicate vendor entries",
      "Late unpaid invoices",
      "Missing real-time cash flow",
    ],
    roiMetrics: [
      { value: "10–14 days", label: "Go-live speed", detail: "Full migration & live bank feeds." },
      { value: "68%", label: "Faster close", detail: "Across 22 migrated finance teams." },
      { value: "100%", label: "Balance match", detail: "Verified with your accountant." },
    ],
    deliverables: [
      { phase: "Week 1", title: "Audit & Clean", items: ["Ledger cleanup", "Tax & currency rules", "Approval roles"] },
      { phase: "Week 2", title: "Go-Live & Train", items: ["Live bank feeds", "Invoice automation", "Staff workshops"] },
    ],
    migrationNote: "Zero-downtime import from QuickBooks, Sage, Excel, or Tally.",
    trainingNote: "Includes recorded workshops and plain-English SOP guides.",
    certifications: ["Certified Xero Advisor", "Migration Partner"],
  },
  {
    slug: "sap",
    code: "SW-02",
    name: "SAP Implementation",
    tagline: "ERP & Inventory",
    hook: "Finance, stock, and branches in one system.",
    headline: "SAP Implementation — One ledger across every branch.",
    bestFor: "Distributors and multi-branch firms with 50–500 staff.",
    employeeRange: "50–500 staff",
    typicalTimeline: "8–16 weeks",
    startingNote: "Milestone quote within 24 hours",
    image: "/images/enterprise-software-suite.jpg",
    caption: "SAP engineers align warehouse counts with finance reporting.",
    overview: "We connect purchasing, warehouse stock, costing, and consolidated branch reporting inside one validated SAP deployment.",
    bottlenecksSolved: [
      "Stock sheets vs. accounting mismatch",
      "Slow multi-branch P&L rollups",
      "Approvals lost in email",
      "Double data entry across teams",
    ],
    roiMetrics: [
      { value: "1 system", label: "Unified ledger", detail: "Finance, stock, sales & purchasing." },
      { value: "99.2%", label: "Stock accuracy", detail: "Average 90 days post-cutover." },
      { value: "4 hrs", label: "SLA response", detail: "Dedicated close-period desk." },
    ],
    deliverables: [
      { phase: "Weeks 1–3", title: "Blueprint", items: ["Branch interviews", "Data cleansing rules", "Hardware spec"] },
      { phase: "Weeks 4–10", title: "Build & Test", items: ["SAP config", "Two trial migrations", "User testing"] },
      { phase: "Weeks 11–16", title: "Cutover", items: ["Weekend switchover", "Role training", "90-day hypercare"] },
    ],
    migrationNote: "Two dry-run migrations reconcile every SKU and balance before launch.",
    trainingNote: "Hands-on training per department: stores, purchasing, and finance.",
    certifications: ["SAP Authorized Partner", "Business One Certified"],
  },
  {
    slug: "oracle",
    code: "SW-03",
    name: "Oracle Solutions",
    tagline: "Enterprise Database",
    hook: "Enterprise database power, licensed right.",
    headline: "Oracle Solutions — Licensed right and built for uptime.",
    bestFor: "High-volume enterprises with 200+ staff and complex compliance.",
    employeeRange: "200+ staff",
    typicalTimeline: "10–20 weeks",
    startingNote: "License audit within 24 hours",
    image: "/images/prod-ups-server.jpg",
    caption: "Oracle architects audit core counts before cluster deployment.",
    overview: "We audit licensing first to remove overspend, then build redundant Oracle database and ERP infrastructure tested with failover drills.",
    bottlenecksSolved: [
      "Over-licensed core fees",
      "Slow executive queries",
      "Untested backup restores",
      "Compliance audit exposure",
    ],
    roiMetrics: [
      { value: "99.95%", label: "Availability", detail: "Active-standby failover architecture." },
      { value: "24 hr", label: "Audit review", detail: "Written sizing check pre-renewal." },
      { value: "15-min", label: "RPO target", detail: "Automated off-site snapshots." },
    ],
    deliverables: [
      { phase: "Stage 1", title: "License Audit", items: ["Core entitlement check", "Cloud vs. on-prem model", "Risk register"] },
      { phase: "Stage 2", title: "Build & Secure", items: ["HA cluster setup", "Encryption & roles", "Benchmark tests"] },
      { phase: "Stage 3", title: "Handover", items: ["Live failover drill", "DBA runbooks", "24/7 escalation"] },
    ],
    migrationNote: "Zero-data-loss replication with verified staging rollback.",
    trainingNote: "Full operational handover for internal IT and DBAs.",
    certifications: ["Oracle Certified Partner", "OCI Architect"],
  },
]

export const smartLivingKits: SmartLivingKit[] = [
  {
    id: "smart-lighting-suite",
    sku: "EX-SL-101",
    name: "Architectural Lighting Suite",
    category: "Lighting",
    price: 1690,
    headline: "Warm dusk scenes, wall keypads, zero flicker.",
    summary: "8 dimming zones, 3 metal wall keypads, local hub.",
    coverage: "Up to 1,600 sq ft",
    installDays: "1–2 days",
    image: "/images/prod-smart-living-hero.jpg",
    caption: "Hardwired lighting works locally even if internet drops.",
    includes: ["8 flicker-free dimming channels", "3 engraved metal keypads", "Local DIN-rail controller", "Dusk & away scene setup"],
    wiringNote: "Works for new builds and neutral-wire retrofits.",
  },
  {
    id: "smart-security-climate",
    sku: "EX-SL-204",
    name: "Climate & Security Core",
    category: "Security",
    price: 1890,
    headline: "Private local cameras, smart locks, zoned climate.",
    summary: "4 PoE 4K cameras, 4TB NVR, 2 thermostats, smart lock.",
    coverage: "Up to 2,500 sq ft",
    installDays: "2 days",
    image: "/images/prod-smart-hub.jpg",
    caption: "Zero mandatory monthly cloud camera fees.",
    includes: ["4 4K PoE cameras", "4TB encrypted local NVR", "2 smart thermostats", "Encrypted entry lock & alerts"],
    wiringNote: "Shielded Cat6 cabling for reliable local uptime.",
  },
  {
    id: "smart-whole-home",
    sku: "EX-SL-390",
    name: "Whole-Residence Ecosystem",
    category: "Full Residence",
    price: 2040,
    headline: "Lighting, climate, and security unified for apartments and townhouses.",
    summary: "Starter whole-home package: lighting scenes, cameras, climate and Wi-Fi 6E mesh.",
    coverage: "Up to 2,500 sq ft",
    installDays: "3–4 days",
    image: "/images/smart-living-interior.jpg",
    caption: "Commissioned directly from architectural floor plans.",
    includes: ["6 lighting zones & 2 keypads", "2 cameras, leak sensors & local NVR", "3-node Wi-Fi 6E mesh", "6-month priority tuning"],
    wiringNote: "Includes pre-wiring walkthrough with lead engineer.",
  },
]

export const caseStudies: CaseStudy[] = [
  {
    id: "meridian-logistics",
    client: "Meridian Freight",
    sector: "Distribution · 4 depots",
    location: "4 depots",
    headline: "SAP live in 12 weeks with 99.4% stock accuracy.",
    metric: "12 wks",
    metricLabel: "Audit to cutover",
    secondaryMetric: "99.4%",
    secondaryLabel: "Stock accuracy",
    summary: "Replaced 14 spreadsheets alongside 18 laptops and 4 office printers.",
    scope: ["SAP", "18x Laptops", "4x Printers"],
  },
  {
    id: "kestrel-architects",
    client: "Kestrel Architects",
    sector: "Architecture Studio",
    location: "HQ Studio",
    headline: "Saved $2,400 every month plotting blueprints in house.",
    metric: "$2,400",
    metricLabel: "Monthly savings",
    secondaryMetric: "14 mo",
    secondaryLabel: "Full payback",
    summary: "Deployed 12 workstations plus one calibrated ArchPlot T36 plotter.",
    scope: ["12x Workstations", "ArchPlot T36"],
  },
  {
    id: "halcyon-clinics",
    client: "Halcyon Clinics",
    sector: "Healthcare · 6 sites",
    location: "6 clinics",
    headline: "7 years of clinic books moved to Xero without missed payroll.",
    metric: "7 yrs",
    metricLabel: "Books reconciled",
    secondaryMetric: "68%",
    secondaryLabel: "Less admin time",
    summary: "Unified Xero billing across six clinics with PIN-secured laser printers.",
    scope: ["Xero Migration", "6x Printers"],
  },
]

export const partnerTrustItems = [
  { label: "Oracle Partner", detail: "Licensing & HA DB" },
  { label: "SAP Partner", detail: "ERP & Migration" },
  { label: "Xero Advisor", detail: "Cloud Accounting" },
  { label: "99.4% Uptime", detail: "Hardware SLA" },
  { label: "24h Quotes", detail: "Direct engineers" },
]

export const processSteps = [
  {
    number: "01",
    title: "Audit & Select",
    duration: "Day 1–2",
    description: "Tell us your team size or floor plan. We verify compatibility and send one fixed quote.",
    deliverable: "Spec sheet & fixed quote",
  },
  {
    number: "02",
    title: "Certified Install",
    duration: "On-site or remote",
    description: "We image laptops, calibrate printers, wire smart panels, and migrate your ledgers.",
    deliverable: "Tested handover checklist",
  },
  {
    number: "03",
    title: "Ongoing SLA",
    duration: "Local support",
    description: "One number covers swaps, toner, Oracle/SAP/Xero updates, and tuning.",
    deliverable: "Single-partner warranty",
  },
]

export const hardwareCategories: Array<"All" | HardwareCategory> = [
  "All",
  "Laptops",
  "Printers",
  "Displays & Tablets",
  "Mobile & Audio",
  "Smart & Power",
]

export function getHardwareById(id: string): HardwareProduct | undefined {
  return hardwareProducts.find((item) => item.id === id)
}

export function getSoftwareBySlug(slug: string): SoftwareSolution | undefined {
  return softwareSolutions.find((item) => item.slug === slug)
}

export function getRelatedHardware(currentId: string, limit = 4): HardwareProduct[] {
  const current = getHardwareById(currentId)
  if (!current) return hardwareProducts.slice(0, limit)
  const sameCategory = hardwareProducts.filter(
    (item) => item.id !== currentId && item.category === current.category
  )
  const others = hardwareProducts.filter(
    (item) => item.id !== currentId && item.category !== current.category
  )
  return [...sameCategory, ...others].slice(0, limit)
}
