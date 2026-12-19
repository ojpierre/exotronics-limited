export type HardwareCategory = "Laptops" | "Printers" | "Accessories"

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
  id: string
  sku: string
  name: string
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
  // Structured fields for side-by-side comparison tool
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
  {
    id: "proworkstation-16",
    sku: "EX-LT-1601",
    name: 'ProWorkstation 16"',
    shortBenefit: "Compile, render, and multitask without fan noise.",
    headline: 'ProWorkstation 16" — Compile, render, and multitask without fan noise.',
    price: 2899,
    category: "Laptops",
    subcategory: "Workstations",
    image: "/images/laptop-workstation.png",
    caption:
      "Exotronics ProWorkstation 16\" — 32GB DDR5 RAM, 14-core CPU, and 22-hour battery endurance tested under sustained 4K export load before dispatch.",
    summary: "32GB DDR5, 1TB NVMe, 16.2\" calibrated matte display, 3-year next-day warranty.",
    whoItIsFor:
      "Built for engineers, financial analysts, and creative directors who run heavy spreadsheets, CAD files, and ERP dashboards side by side all day.",
    specBenefits: [
      {
        label: "Memory",
        value: "32GB DDR5 (upgradeable to 64GB)",
        benefit: "Run large Excel models, local databases, and browser tabs together with zero lag.",
      },
      {
        label: "Storage",
        value: "1TB PCIe Gen 4 NVMe SSD",
        benefit: "Boot Windows Pro or Linux in 9 seconds and transfer 10GB project folders in under 5 seconds.",
      },
      {
        label: "Thermals & Battery",
        value: "Dual vapor-chamber cooling, 99Wh battery",
        benefit: "Work an 8-hour client site visit unplugged without loud fan noise during boardroom calls.",
      },
      {
        label: "Chassis & Ports",
        value: "Machined aluminum, 3x Thunderbolt 4, HDMI 2.1, Ethernet",
        benefit: "Plug straight into dual 4K monitors and office networks without carrying plastic dongles.",
      },
    ],
    riskReversal:
      "Delivered imaged, updated, and ready to log in. Includes 3-year local on-site hardware warranty and optional desk-side setup by Exotronics technicians.",
    installationFee: 145,
    installationLabel: "On-site imaging, data transfer & security setup",
    deliveryWindow: "2–3 business days",
    warranty: "3-Year Next-Business-Day On-Site",
    slaTier: "Priority 24h swap unit",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "14-Core Workstation CPU (5.2GHz)",
      memoryOrSpeed: "32GB DDR5-5600",
      storageOrDutyCycle: "1TB PCIe Gen 4 NVMe",
      displayOrFormat: '16.2" IPS 3840x2400 (500 nits)',
      weightOrFootprint: "1.98 kg",
      warrantyTerm: "3-Year On-Site NBD",
    },
    configurations: [
      { label: "32GB RAM / 1TB SSD", priceDelta: 0, available: true },
      { label: "64GB RAM / 2TB SSD", priceDelta: 650, available: true },
      { label: "96GB RAM / 4TB SSD", priceDelta: 1290, available: true },
    ],
    finishes: [
      { name: "Space Graphite", hex: "#2D3136", available: true },
      { name: "Raw Aluminum", hex: "#C8C9CC", available: true },
    ],
  },
  {
    id: "executive-ultrabook-14",
    sku: "EX-LT-1402",
    name: 'Executive Ultrabook 14"',
    shortBenefit: "Full workweek travel speed at 1.18 kilograms.",
    headline: 'Executive Ultrabook 14" — Full workweek travel speed at 1.18 kilograms.',
    price: 1949,
    category: "Laptops",
    subcategory: "Executive Ultrabooks",
    image: "/images/laptop-ultrabook.png",
    caption:
      "Exotronics Executive Ultrabook 14\" — 1.18 kg anodized aluminum body, hardware fingerprint sign-in, and 18-hour battery life for executives in transit.",
    summary: "16GB LPDDR5X, 512GB NVMe, LTE-ready 14\" anti-glare screen, 1.18 kg.",
    whoItIsFor:
      "Built for directors, auditors, and field consultants who split their week between airports, client offices, and home desks.",
    specBenefits: [
      {
        label: "Portability",
        value: "1.18 kg, 14.2mm profile",
        benefit: "Carry it all day in a slim briefcase without shoulder fatigue or fragile hinge flex.",
      },
      {
        label: "Display",
        value: '14" 2.8K anti-glare matte panel (450 nits)',
        benefit: "Read financial statements clearly beside bright café windows or under overhead office LEDs.",
      },
      {
        label: "Security",
        value: "TPM 2.0, hardware privacy shutter, fingerprint key",
        benefit: "Meet corporate audit rules for encrypted finance access on public hotel Wi-Fi.",
      },
      {
        label: "Battery",
        value: "65Wh rapid-charge cell (80% in 42 minutes)",
        benefit: "Top up enough power for a full afternoon meeting during a brief coffee break.",
      },
    ],
    riskReversal:
      "Delivered configured with corporate security baselines. Backed by 3-year local replacement warranty and optional remote MDM enrollment.",
    installationFee: 110,
    installationLabel: "Device hardening, email & cloud drive migration",
    deliveryWindow: "2 business days",
    warranty: "3-Year Local Replacement",
    slaTier: "48h courier swap",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "12-Core Low-Power Pro CPU (4.8GHz)",
      memoryOrSpeed: "16GB LPDDR5X-6400",
      storageOrDutyCycle: "512GB PCIe Gen 4 NVMe",
      displayOrFormat: '14.0" 2.8K Anti-Glare (450 nits)',
      weightOrFootprint: "1.18 kg",
      warrantyTerm: "3-Year Local Replacement",
    },
    configurations: [
      { label: "16GB RAM / 512GB SSD", priceDelta: 0, available: true },
      { label: "32GB RAM / 1TB SSD", priceDelta: 420, available: true },
    ],
    finishes: [
      { name: "Matte Silver", hex: "#D6D7D9", available: true },
      { name: "Slate Black", hex: "#1E2226", available: true },
    ],
  },
  {
    id: "field-workstation-15",
    sku: "EX-LT-1508",
    name: 'SiteEngineer 15" Pro',
    shortBenefit: "Built for dusty sites and heavy CAD drawings.",
    headline: 'SiteEngineer 15" Pro — Built for dusty sites and heavy CAD drawings.',
    price: 2390,
    category: "Laptops",
    subcategory: "Workstations",
    image: "/images/laptop-workstation.png",
    caption:
      "Exotronics SiteEngineer 15\" Pro — spill-sealed keyboard, discrete workstation GPU, and MIL-STD-810H rated hinges for construction and factory teams.",
    summary: "32GB RAM, discrete 8GB GPU, spill-resistant keyboard, 1,000-nit outdoor screen.",
    whoItIsFor:
      "Built for architects, civil engineers, and plant managers who review AutoCAD plans and ERP inventory logs outdoors.",
    specBenefits: [
      {
        label: "Outdoor Display",
        value: '15.6" 1,000-nit matte IPS',
        benefit: "Inspect floor plans and wiring schedules in direct afternoon sunlight without squinting.",
      },
      {
        label: "Graphics",
        value: "Discrete 8GB Workstation GPU",
        benefit: "Orbit 3D Revit and SolidWorks assemblies smoothly during on-site client sign-offs.",
      },
      {
        label: "Durability",
        value: "MIL-STD-810H drop & dust tested, sealed keyboard",
        benefit: "Survive rain droplets, concrete dust, and truck cab vibrations without service tickets.",
      },
      {
        label: "Ports",
        value: "Dual USB-A, RJ45 Ethernet, Thunderbolt 4, HDMI",
        benefit: "Connect straight to older barcode scanners, PLCs, and site printers.",
      },
    ],
    riskReversal:
      "Ships with accidental damage protection option and 48-hour bench turnaround across our regional service centers.",
    installationFee: 165,
    installationLabel: "CAD driver tuning, VPN & site software setup",
    deliveryWindow: "3–4 business days",
    warranty: "3-Year Commercial Hardware",
    slaTier: "Priority 24h swap unit",
    inStock: true,
    featured: false,
    compare: {
      processorOrEngine: "14-Core CPU + 8GB Pro GPU",
      memoryOrSpeed: "32GB DDR5-5200",
      storageOrDutyCycle: "1TB PCIe Gen 4 NVMe",
      displayOrFormat: '15.6" FHD 1000-nit Outdoor Matte',
      weightOrFootprint: "2.12 kg",
      warrantyTerm: "3-Year Commercial Hardware",
    },
    configurations: [
      { label: "32GB RAM / 1TB SSD", priceDelta: 0, available: true },
      { label: "64GB RAM / 2TB SSD", priceDelta: 690, available: true },
    ],
    finishes: [
      { name: "Anodized Charcoal", hex: "#23272B", available: true },
    ],
  },
  {
    id: "workforce-mono-m80",
    sku: "EX-PR-8040",
    name: "WorkForce MonoLaser M80",
    shortBenefit: "Prints 62 pages per minute without paper jams.",
    headline: "WorkForce MonoLaser M80 — Prints 62 pages per minute without paper jams.",
    price: 1680,
    category: "Printers",
    subcategory: "Commercial Laser",
    image: "/images/printer-commercial.jpg",
    caption:
      "Exotronics WorkForce MonoLaser M80 — rated for 120,000 pages per month with dual 550-sheet steel paper trays and PIN-release confidentiality.",
    summary: "62 ppm mono laser, 120,000-page monthly duty cycle, duplex scan, PIN print.",
    whoItIsFor:
      "Built for accounting firms, legal practices, and busy operations offices printing invoices, contracts, and picking slips all day.",
    specBenefits: [
      {
        label: "Print Speed",
        value: "62 pages per minute, 4.9s first page out",
        benefit: "Eliminate the morning queue behind the office printer before client meetings.",
      },
      {
        label: "Monthly Duty Cycle",
        value: "120,000 pages max (15,000 recommended)",
        benefit: "Replace brittle plastic consumer printers that seize up during month-end close.",
      },
      {
        label: "Paper Capacity",
        value: "Dual 550-sheet trays + 100-sheet bypass",
        benefit: "Load plain bond and company letterhead simultaneously and refill half as often.",
      },
      {
        label: "Cost Control",
        value: "High-yield 25,000-page toner & PIN release",
        benefit: "Stop payroll sheets and client contracts from sitting unattended on the output tray.",
      },
    ],
    riskReversal:
      "Includes initial starter toner, 2-year on-site technician coverage, and optional managed-print toner auto-replenishment.",
    installationFee: 220,
    installationLabel: "On-site placement, network queues & staff scan-to-email setup",
    deliveryWindow: "3–5 business days",
    warranty: "2-Year On-Site Technician SLA",
    slaTier: "8-business-hour response",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "Heavy-Duty Commercial Mono Laser",
      memoryOrSpeed: "62 ppm (Duplex)",
      storageOrDutyCycle: "120,000 pages / month",
      displayOrFormat: "A4 / Legal / Envelopes",
      weightOrFootprint: "48 x 49 x 52 cm (28 kg)",
      warrantyTerm: "2-Year On-Site SLA",
    },
    configurations: [
      { label: "Standard (Dual 550-sheet Trays)", priceDelta: 0, available: true },
      { label: "+ Cabinet Stand & 25K Extra Toner", priceDelta: 480, available: true },
    ],
    finishes: [
      { name: "Matte Charcoal", hex: "#2A2E33", available: true },
    ],
  },
  {
    id: "archplot-t36-large-format",
    sku: "EX-PR-3600",
    name: 'ArchPlot T36 Wide-Format',
    shortBenefit: "Prints sharp 36-inch blueprints in 24 seconds.",
    headline: 'ArchPlot T36 Wide-Format — Prints sharp 36-inch blueprints in 24 seconds.',
    price: 4250,
    category: "Printers",
    subcategory: "Large Format",
    image: "/images/printer-large-format.jpg",
    caption:
      "Exotronics ArchPlot T36 — 6-channel pigment ink system renders hairline 0.02mm CAD drawings on matte bond, tracing vellum, and presentation board.",
    summary: "36\" roll feed, 24s D-size blueprint, 6-ink pigment accuracy, built-in stacker.",
    whoItIsFor:
      "Built for architecture studios, engineering consultancies, and property developers tired of paying rush fees to external print shops.",
    specBenefits: [
      {
        label: "Line Accuracy",
        value: "±0.1% line accuracy, 2400 x 1200 dpi",
        benefit: "Keep structural dimensions and elevation callouts true to scale across multi-sheet sets.",
      },
      {
        label: "Output Speed",
        value: "24 seconds per A1 / D-size sheet",
        benefit: "Reprint a full 30-sheet permit set during a morning design review before leaving for site.",
      },
      {
        label: "Media Handling",
        value: "Dual auto-switching 36\" rolls + sheet cutter",
        benefit: "Switch between drafting bond and heavy presentation stock without manual reloading.",
      },
      {
        label: "Ink Architecture",
        value: "300ml matte-black & pigment cartridges",
        benefit: "Deliver water-resistant site drawings that stay legible in damp outdoor conditions.",
      },
    ],
    riskReversal:
      "Delivered inside your studio room with stand assembly, color calibration test print, and full 2-year on-site printhead coverage.",
    installationFee: 390,
    installationLabel: "White-glove studio assembly, roll calibration & CAD driver setup",
    deliveryWindow: "5–7 business days",
    warranty: "2-Year On-Site + Printhead Cover",
    slaTier: "Next-business-day engineer",
    inStock: true,
    featured: true,
    compare: {
      processorOrEngine: "6-Channel Pigment Thermal Plotter",
      memoryOrSpeed: "24 sec per A1 / D-size",
      storageOrDutyCycle: "350+ wide-format rolls / yr",
      displayOrFormat: 'Up to 36" Dual Roll + Cut Sheet',
      weightOrFootprint: "139 x 70 x 106 cm (74 kg)",
      warrantyTerm: "2-Year On-Site SLA",
    },
    configurations: [
      { label: "36\" Plotter + Catch Basket", priceDelta: 0, available: true },
      { label: "36\" Plotter + Flat Stacker + Ink Kit", priceDelta: 840, available: true },
    ],
    finishes: [
      { name: "Slate & Brushed Steel", hex: "#434952", available: true },
    ],
  },
  {
    id: "managed-fleet-bundle",
    sku: "EX-PR-4200",
    name: "OfficeHub Color MFP C55",
    shortBenefit: "Color proposals, duplex scanning, predictable monthly cost.",
    headline: "OfficeHub Color MFP C55 — Color proposals, duplex scanning, predictable monthly cost.",
    price: 3120,
    category: "Printers",
    subcategory: "Managed Print",
    image: "/images/printer-commercial.jpg",
    caption:
      "Exotronics OfficeHub Color MFP C55 — 140-ipm single-pass document scanner and Pantone-calibrated color for teams producing client-facing tenders.",
    summary: "55 ppm color MFP, 140 ipm dual scanner, 200,000-page monthly duty cycle.",
    whoItIsFor:
      "Built for mid-size offices of 15–80 staff replacing multiple cramped desktop inkjets with one accountable central machine.",
    specBenefits: [
      {
        label: "Scanning Throughput",
        value: "140 images per minute single-pass duplex",
        benefit: "Digitize a full binder of historical vendor invoices into Xero or SAP in minutes.",
      },
      {
        label: "Color Consistency",
        value: "Pantone-calibrated laser toner engine",
        benefit: "Print tender decks and board packs that match company brand colors on every copy.",
      },
      {
        label: "Duty Cycle",
        value: "200,000 pages per month rating",
        benefit: "Run a single workgroup device across two departments without heat faults.",
      },
      {
        label: "Department Tracking",
        value: "NFC badge tap & per-cost-center quotas",
        benefit: "Assign exact print costs to client matters or branch budgets automatically.",
      },
    ],
    riskReversal:
      "Eligible for Exotronics Managed Print SLA with quarterly preventive cleaning and zero surprise toner shortages.",
    installationFee: 295,
    installationLabel: "Network integration, badge rules & OCR scan routing",
    deliveryWindow: "4–6 business days",
    warranty: "3-Year Commercial On-Site",
    slaTier: "8-business-hour response",
    inStock: true,
    featured: false,
    compare: {
      processorOrEngine: "Color Laser Multifunction + OCR",
      memoryOrSpeed: "55 ppm Color / 140 ipm Scan",
      storageOrDutyCycle: "200,000 pages / month",
      displayOrFormat: "A3 / A4 / Tabloid / Booklet",
      weightOrFootprint: "61 x 65 x 92 cm (68 kg)",
      warrantyTerm: "3-Year On-Site SLA",
    },
    configurations: [
      { label: "Standard Floor MFP", priceDelta: 0, available: true },
      { label: "+ Staple Finisher & Extra 2x550 Trays", priceDelta: 920, available: true },
    ],
    finishes: [
      { name: "Graphite Steel", hex: "#353A40", available: true },
    ],
  },
  {
    id: "dock-thunderbolt-pro",
    sku: "EX-AC-410",
    name: "StudioDock TB4 Enterprise",
    shortBenefit: "One cable powers two 4K monitors and Ethernet.",
    headline: "StudioDock TB4 Enterprise — One cable powers two 4K monitors and Ethernet.",
    price: 349,
    category: "Accessories",
    subcategory: "Docks & Power",
    image: "/images/studio-monitor.png",
    caption:
      "Exotronics StudioDock TB4 — CNC aluminum enclosure delivering 96W charging, 2.5Gb Ethernet, and dual 4K 60Hz output over one braided cord.",
    summary: "96W host charging, dual 4K 60Hz, 2.5Gb Ethernet, 6 USB ports, solid aluminum.",
    whoItIsFor:
      "Built for hot-desking teams and executives who reconnect their laptop at the desk five times a day.",
    specBenefits: [
      {
        label: "Single-Cable Power",
        value: "96W Thunderbolt 4 pass-through",
        benefit: "Keep your workstation charger packed in your travel bag permanently.",
      },
      {
        label: "Display Bandwidth",
        value: "Dual 4K 60Hz or single 8K 30Hz",
        benefit: "Run full-screen ERP ledgers alongside live spreadsheets with crisp native text.",
      },
      {
        label: "Wired Speed",
        value: "2.5Gb RJ45 Ethernet",
        benefit: "Transfer large backups and database exports without congested office Wi-Fi drops.",
      },
    ],
    riskReversal: "2-year advance replacement warranty. In stock for next-day dispatch.",
    installationFee: 45,
    installationLabel: "Desk cable-routing & dual-monitor alignment",
    deliveryWindow: "1–2 business days",
    warranty: "2-Year Advance Replacement",
    slaTier: "Next-day dispatch swap",
    inStock: true,
    featured: false,
    compare: {
      processorOrEngine: "Thunderbolt 4 Certified Controller",
      memoryOrSpeed: "40 Gbps Throughput / 96W PD",
      storageOrDutyCycle: "2.5Gb Ethernet + 11 Ports",
      displayOrFormat: "Dual 4K 60Hz Output",
      weightOrFootprint: "21 x 8 x 3 cm (0.62 kg)",
      warrantyTerm: "2-Year Advance Swap",
    },
    configurations: [
      { label: "Standard Dock + 0.8m Braided Cable", priceDelta: 0, available: true },
      { label: "Dock + 2m Active Cable & Desk Mount", priceDelta: 75, available: true },
    ],
    finishes: [
      { name: "Brushed Aluminum", hex: "#BDBFC2", available: true },
    ],
  },
  {
    id: "ups-rack-smart",
    sku: "EX-AC-920",
    name: "PowerGuard 2200VA Rack UPS",
    shortBenefit: "Keeps servers and routers running through blackouts.",
    headline: "PowerGuard 2200VA Rack UPS — Keeps servers and routers running through blackouts.",
    price: 980,
    category: "Accessories",
    subcategory: "Power Protection",
    image: "/images/installation-technician.jpg",
    caption:
      "Exotronics PowerGuard 2200VA — pure sine-wave battery backup protects ERP servers, PoE switches, and POS gateways during grid dips and surges.",
    summary: "2200VA / 1980W pure sine-wave, network management card, 2U rack/tower.",
    whoItIsFor:
      "Built for branches, clinics, and warehouses that lose money the second a router or local server drops offline.",
    specBenefits: [
      {
        label: "Clean Waveform",
        value: "1980W pure sine-wave output",
        benefit: "Avoid corrupted database tables and reboot loops triggered by cheap stepped-wave UPS units.",
      },
      {
        label: "Runtime",
        value: "42 minutes at typical branch rack load",
        benefit: "Bridge brief outages cleanly or trigger automated safe server shutdowns.",
      },
      {
        label: "Alerts",
        value: "Built-in SNMP email & SMS alerts",
        benefit: "Notify your IT contact immediately before a failing battery takes the office dark.",
      },
    ],
    riskReversal: "Includes 3-year chassis warranty and 2-year hot-swappable battery pack coverage.",
    installationFee: 185,
    installationLabel: "Rack mounting, load balancing & graceful-shutdown testing",
    deliveryWindow: "3–4 business days",
    warranty: "3-Year Chassis / 2-Year Battery",
    slaTier: "Next-business-day engineer",
    inStock: true,
    featured: false,
    compare: {
      processorOrEngine: "Line-Interactive Pure Sine-Wave",
      memoryOrSpeed: "2200VA / 1980W Capacity",
      storageOrDutyCycle: "42 min @ 500W Load",
      displayOrFormat: "2U Rackmount or Floor Tower",
      weightOrFootprint: "44 x 66 x 8.6 cm (24.5 kg)",
      warrantyTerm: "3-Year Chassis Warranty",
    },
    configurations: [
      { label: "2200VA Unit Only", priceDelta: 0, available: true },
      { label: "2200VA + Extended External Battery Pack", priceDelta: 540, available: true },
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
    tagline: "Cloud Accounting & Automation",
    hook: "Real-time cloud accounting without the spreadsheet chaos.",
    headline: "Xero Setup & Migration — Clean books, live bank feeds, zero spreadsheet chase.",
    bestFor: "Growing businesses with 5 to 75 employees replacing manual spreadsheets or legacy desktop accounting.",
    employeeRange: "1–75 employees",
    typicalTimeline: "10–14 business days",
    startingNote: "Fixed-scope migration fee quoted within 24 hours",
    image: "/images/enterprise-software-suite.jpg",
    caption:
      "Exotronics Xero implementation team reconciles multi-year ledgers, automates invoice reminders, and connects live bank feeds before hand-off.",
    overview:
      "Most Xero rollouts break inside the first quarter because teams import messy charts of accounts without opening-balance audits. Exotronics cleans your historical records, configures tax codes, links bank feeds and receipt capture, and trains your finance clerk on real transactions.",
    bottlenecksSolved: [
      "Manual month-end reconciliation taking 5+ days",
      "Duplicate vendor entries and unverified tax filings",
      "Invoices sitting unpaid with no automated follow-up",
      "Zero live visibility into cash flow between board meetings",
    ],
    roiMetrics: [
      { value: "10–14 days", label: "Typical go-live", detail: "Full historical ledger audit and live feed cutover." },
      { value: "68%", label: "Faster month-end", detail: "Measured across 22 client finance teams after migration." },
      { value: "100%", label: "Opening-balance match", detail: "Signed off alongside your external accountant." },
    ],
    deliverables: [
      {
        phase: "Week 1",
        title: "Audit & Chart of Accounts",
        items: ["Legacy ledger cleanup", "Tax & multi-currency mapping", "Role permissions & approval rules"],
      },
      {
        phase: "Week 2",
        title: "Migration, Feeds & Training",
        items: ["Live bank & payment feed setup", "Branded invoice templates", "Hands-on staff workshop + 30-day hypercare"],
      },
    ],
    migrationNote: "We migrate up to 5 years of comparative balances from QuickBooks, Sage, Excel, or Tally with zero downtime during invoicing.",
    trainingNote: "Includes two recorded role-specific workshops for bookkeepers and directors, plus written SOP cheat sheets.",
    certifications: ["Certified Xero Advisor", "Migration Specialist Partner", "Payroll & Inventory Integrator"],
  },
  {
    slug: "sap",
    code: "SW-02",
    name: "SAP Implementation",
    tagline: "ERP Integration, Migration & Training",
    hook: "Connect finance, supply chain, and operations in one system.",
    headline: "SAP Implementation — One accurate ledger across finance, stock, and branches.",
    bestFor: "Distributors, manufacturers, and multi-branch firms with 50 to 500+ staff outgrowing disconnected tools.",
    employeeRange: "50–500 employees",
    typicalTimeline: "8–16 weeks",
    startingNote: "Milestone-based implementation & license quote within 24 hours",
    image: "/images/enterprise-software-suite.jpg",
    caption:
      "Exotronics SAP engineers map warehouse stock movements, purchase approvals, and consolidated branch reporting inside one validated system.",
    overview:
      "Disconnected inventory sheets, procurement emails, and accounting ledgers hide margin leaks until year-end audit. Our certified SAP consultants unify purchasing, warehouse stock, production costing, and financial reporting—without disrupting daily dispatch.",
    bottlenecksSolved: [
      "Stock counts on paper disagreeing with accounting balances",
      "Multi-branch managers waiting weeks for consolidated P&L reports",
      "Purchasing approvals stuck inside email threads",
      "Manual re-entry between warehouse, sales, and finance software",
    ],
    roiMetrics: [
      { value: "1 system", label: "Single source of truth", detail: "Finance, purchasing, warehouse, and CRM tied together." },
      { value: "99.2%", label: "Inventory accuracy", detail: "Average post-cutover cycle-count precision after 90 days." },
      { value: "4 hrs", label: "SLA support response", detail: "Dedicated post-launch engineering desk during close periods." },
    ],
    deliverables: [
      {
        phase: "Weeks 1–3",
        title: "Process Blueprint",
        items: ["Branch workflow interviews", "Data cleansing rules", "Integration & hardware barcode spec"],
      },
      {
        phase: "Weeks 4–10",
        title: "Build, Migrate & Test",
        items: ["SAP Business One / S/4HANA config", "Two full trial migrations", "User acceptance testing sign-off"],
      },
      {
        phase: "Weeks 11–16",
        title: "Cutover & Hypercare",
        items: ["Zero-downtime weekend cutover", "Department training sessions", "90-day on-site & remote SLA"],
      },
    ],
    migrationNote: "We run two full dry-run migrations and reconcile every SKU, debtor, and creditor balance before production switchover.",
    trainingNote: "Role-based training delivered per department: procurement, stores, finance, and executive reporting.",
    certifications: ["SAP Authorized Implementation Partner", "SAP Business One Certified", "Database Migration Lead"],
  },
  {
    slug: "oracle",
    code: "SW-03",
    name: "Oracle Solutions",
    tagline: "Licensing, Deployment & Database Scale",
    hook: "Enterprise-grade database power, configured for scale.",
    headline: "Oracle Solutions — Licensed right, tuned for uptime, audited for compliance.",
    bestFor: "High-volume enterprises, regulated financial firms, and multi-entity organizations with complex database and ERP requirements.",
    employeeRange: "200+ employees",
    typicalTimeline: "10–20 weeks",
    startingNote: "License audit & architecture proposal within 24 hours",
    image: "/images/enterprise-software-suite.jpg",
    caption:
      "Exotronics Oracle architects audit core licensing terms first—cutting avoidable over-licensing before deploying redundant high-availability clusters.",
    overview:
      "Oracle licensing mistakes cost enterprises hundreds of thousands in unnecessary fees. Our architects audit your processor cores, compliance rules, and growth horizon first, then engineer a resilient Oracle database and ERP deployment backed by verifiable disaster-recovery drills.",
    bottlenecksSolved: [
      "Over-licensed core counts draining annual IT budgets",
      "Slow reporting queries stalling executive dashboards",
      "Unverified backup and failover procedures",
      "Audit exposure across legacy on-premise and cloud instances",
    ],
    roiMetrics: [
      { value: "99.95%", label: "Target availability", detail: "Active-standby failover architecture tested quarterly." },
      { value: "24 hr", label: "License audit turnaround", detail: "Written sizing review before you sign a renewal." },
      { value: "15-min", label: "Recovery point (RPO)", detail: "Automated off-site archival snapshots & restore checks." },
    ],
    deliverables: [
      {
        phase: "Stage 1",
        title: "License & Sizing Audit",
        items: ["Core-factor entitlement review", "On-prem vs. OCI cloud cost model", "Compliance risk register"],
      },
      {
        phase: "Stage 2",
        title: "Deployment & Hardening",
        items: ["High-availability cluster build", "Encryption & role-based security", "Performance benchmark verification"],
      },
      {
        phase: "Stage 3",
        title: "Operations & SLA Hand-Off",
        items: ["Live failover drill", "DBA runbooks & team handover", "24/7 critical incident escalation"],
      },
    ],
    migrationNote: "Zero-data-loss replication cutover with rollback protection verified on staging hardware matching production specs.",
    trainingNote: "Direct engineering handover for internal IT teams covering patching, backups, performance tuning, and license governance.",
    certifications: ["Oracle Certified Partner", "OCI Infrastructure Architect", "Database High-Availability Lead"],
  },
]

export const smartLivingKits: SmartLivingKit[] = [
  {
    id: "smart-lighting-suite",
    sku: "EX-SL-101",
    name: "Architectural Lighting Suite",
    category: "Lighting",
    price: 4950,
    headline: "Warm dusk scenes, wall keypads, zero flickering dimmers.",
    summary: "Up to 16 hardwired lighting zones, 6 brushed-metal wall keypads, local automation hub.",
    coverage: "Up to 3,200 sq ft",
    installDays: "2–3 days on-site",
    image: "/images/smart-living-interior.jpg",
    caption:
      "Exotronics Architectural Lighting Suite — hardwired dimmers and brushed-bronze keypads keep working locally even when internet service drops.",
    includes: [
      "16 flicker-free architectural dimming channels",
      "6 engraved brushed-bronze or matte-black wall keypads",
      "Local DIN-rail automation controller (no cloud dependency)",
      "Custom dusk, dinner, and away scene programming",
    ],
    wiringNote: "Compatible with new builds and retrofit homes with neutral wires. Verified during site walkthrough.",
  },
  {
    id: "smart-security-climate",
    sku: "EX-SL-204",
    name: "Climate & Security Core",
    category: "Security",
    price: 6400,
    headline: "Private local cameras, smart locks, and zoned climate.",
    summary: "6 PoE 4K cameras with local NVR, 4 smart thermostats, perimeter access sensors.",
    coverage: "Up to 4,500 sq ft",
    installDays: "3–4 days on-site",
    image: "/images/smart-living-interior.jpg",
    caption:
      "Exotronics Climate & Security Core — encrypted footage stays on your own local drive with zero mandatory monthly cloud fees.",
    includes: [
      "6 discreet 4K PoE exterior/interior cameras",
      "8TB encrypted local NVR recorder (no cloud subscription)",
      "4 precision room climate thermostats with occupancy logic",
      "Encrypted door entry sensors & instant mobile alerts",
    ],
    wiringNote: "All cameras and controllers wired via shielded Cat6 cabling for reliable uninterrupted uptime.",
  },
  {
    id: "smart-whole-home",
    sku: "EX-SL-390",
    name: "Whole-Residence Ecosystem",
    category: "Full Residence",
    price: 14800,
    headline: "Lighting, shades, climate, audio, and security under one wall plate.",
    summary: "Full floor-plan engineering, motorized shades, multi-room audio, wired network backbone.",
    coverage: "4,500–8,000+ sq ft",
    installDays: "7–10 days on-site",
    image: "/images/smart-living-interior.jpg",
    caption:
      "Exotronics Whole-Residence Ecosystem — commissioned from architectural CAD plans so lighting, blinds, and temperature respond together quietly.",
    includes: [
      "Complete architectural lighting + motorized sheer blind integration",
      "Multi-zone climate, water shut-off leak sensors & security NVR",
      "Enterprise Wi-Fi 6E mesh access points & brushed rack panel",
      "12-month priority technician tuning & seasonal scene updates",
    ],
    wiringNote: "Requires a pre-install architectural walkthrough with our lead smart-home engineer.",
  },
]

export const caseStudies: CaseStudy[] = [
  {
    id: "meridian-logistics",
    client: "Meridian Freight & Cold Storage",
    sector: "Distribution",
    location: "4 regional depots",
    headline: "Replaced 14 disconnected spreadsheets and 3 failing servers with SAP in 12 weeks.",
    metric: "12 wks",
    metricLabel: "Audit to full cutover",
    secondaryMetric: "99.4%",
    secondaryLabel: "Stock accuracy at 90 days",
    summary:
      "Exotronics deployed SAP Business One alongside 18 ruggedized laptops and 4 commercial label/laser printers. Month-end reconciliation dropped from nine business days to two.",
    scope: ["SAP Implementation", "18x Laptops", "4x Commercial Printers", "UPS Rack"],
  },
  {
    id: "kestrel-architects",
    client: "Kestrel & Partners Architecture",
    sector: "Architecture & Engineering",
    location: "Head office studio",
    headline: "Cut external plotting bills by $2,400 every month with one calibrated ArchPlot T36.",
    metric: "$2,400",
    metricLabel: "Monthly print savings",
    secondaryMetric: "14 mo",
    secondaryLabel: "Full hardware payback",
    summary:
      "Supplied 12 ProWorkstation 16\" units imaged overnight and one ArchPlot T36 plotter calibrated to drafting standards. Architects print full A1 permit sets in house before site meetings.",
    scope: ["12x ProWorkstation 16\"", "ArchPlot T36", "Managed Ink SLA"],
  },
  {
    id: "halcyon-clinics",
    client: "Halcyon Dental Group",
    sector: "Multi-Site Healthcare",
    location: "6 clinic locations",
    headline: "Migrated 7 years of messy books to Xero with zero missed payroll cycles.",
    metric: "7 yrs",
    metricLabel: "Ledger history reconciled",
    secondaryMetric: "68%",
    secondaryLabel: "Less admin bookkeeping time",
    summary:
      "Audited six separate clinic ledgers, unified Xero chart of accounts with automated supplier bill capture, and replaced failing reception printers with PIN-secured MonoLaser M80 units.",
    scope: ["Xero Setup & Migration", "6x MonoLaser M80", "Staff Training"],
  },
]

export const partnerTrustItems = [
  { label: "Oracle Partner", detail: "Licensing & HA Database" },
  { label: "SAP Partner", detail: "ERP & Migration" },
  { label: "Xero Advisor", detail: "Cloud Accounting" },
  { label: "99.4% Uptime", detail: "First-year hardware SLA" },
  { label: "24h Quotes", detail: "Direct from engineers" },
]

export const processSteps = [
  {
    number: "01",
    title: "Audit & Select",
    duration: "Day 1–2",
    description:
      "Tell us your headcount, workload, or floor plan. An engineer verifies compatibility, core licensing, or power requirements before you spend a dollar.",
    deliverable: "Written spec sheet & fixed quote",
  },
  {
    number: "02",
    title: "Certified Installation",
    duration: "On-site or remote",
    description:
      "We image your laptops, calibrate printers, wire smart home panels, migrate your accounting ledgers, and test backups before turning the system over.",
    deliverable: "Signed commissioning checklist",
  },
  {
    number: "03",
    title: "Ongoing Support",
    duration: "Local SLA",
    description:
      "One phone number covers hardware swaps, toner replenishment, Xero/SAP/Oracle updates, and seasonal smart-home tuning. No finger-pointing between vendors.",
    deliverable: "Accountable single-partner warranty",
  },
]

export function getHardwareById(id: string): HardwareProduct | undefined {
  return hardwareProducts.find((item) => item.id === id)
}

export function getSoftwareBySlug(slug: string): SoftwareSolution | undefined {
  return softwareSolutions.find((item) => item.slug === slug)
}

export function getRelatedHardware(currentId: string, limit = 3): HardwareProduct[] {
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
