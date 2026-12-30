export type HeroShape =
  | "school-cube"
  | "pawn-diamond"
  | "radar-rings"
  | "speed-torus"
  | "scan-prism"
  | "lens-knot"
  | "eye-sphere"
  | "commerce-knot"
  | "biometric-cage"
  | "factory-hex"
  | "data-bars"
  | "yolo-frame";

export type MotifIconName =
  | "GraduationCap"
  | "BookOpen"
  | "PencilRuler"
  | "CalendarDays"
  | "Bell"
  | "Gem"
  | "Scale"
  | "Coins"
  | "Receipt"
  | "Vault"
  | "Mic"
  | "FileSearch"
  | "AlertTriangle"
  | "Wrench"
  | "Gauge"
  | "Car"
  | "MapPin"
  | "Tag"
  | "Sparkles"
  | "QrCode"
  | "Boxes"
  | "ClipboardCheck"
  | "BarChart3"
  | "Video"
  | "Waves"
  | "Languages"
  | "Award"
  | "Eye"
  | "ShieldCheck"
  | "Activity"
  | "Radar"
  | "Store"
  | "Truck"
  | "ShoppingBag"
  | "CreditCard"
  | "ScanFace"
  | "Clock"
  | "Users"
  | "Kanban"
  | "Sprout"
  | "Pill"
  | "Smartphone"
  | "Shirt"
  | "Factory"
  | "Globe2"
  | "FileSpreadsheet"
  | "LineChart"
  | "Camera"
  | "ScanLine"
  | "Cpu"
  | "CheckCircle2";

export interface StoryStep {
  phase: string;
  title: string;
  detail: string;
  icon: MotifIconName;
}

export interface ProjectTheme {
  eyebrow: string;
  heroLabel: string;
  patternClass: string;
  pageBg: string;
  accentBg: string;
  accentText: string;
  borderTint: string;
  darkAccent: string;
  heroShape: HeroShape;
  motifs: [MotifIconName, MotifIconName, MotifIconName, MotifIconName];
  storyTitle: string;
  storySubtitle: string;
  storySteps: StoryStep[];
  bannerQuote: string;
  motionStyle: "alternating" | "diagonal" | "swing" | "zoom-slide";
}

export const PROJECT_THEMES: Record<string, ProjectTheme> = {
  "school-management": {
    eyebrow: "SMART CAMPUS OPERATING SYSTEM · SAAS",
    heroLabel: "Academics · Attendance · Fees · Parents",
    patternClass: "pattern-notebook",
    pageBg: "#f2fafe",
    accentBg: "rgba(6, 182, 212, 0.12)",
    accentText: "#0e7490",
    borderTint: "rgba(6, 182, 212, 0.28)",
    darkAccent: "#22d3ee",
    heroShape: "school-cube",
    motifs: ["GraduationCap", "BookOpen", "PencilRuler", "CalendarDays"],
    storyTitle: "A Day Inside Your Digital Campus",
    storySubtitle: "Connecting principals, teachers, parents, and students without paper registers.",
    storySteps: [
      {
        phase: "STEP 01 · MORNING",
        title: "Admissions & Smart Roll Call",
        detail: "Digital student onboarding flows straight into live timetables and class-wise attendance sync.",
        icon: "CalendarDays",
      },
      {
        phase: "STEP 02 · CLASSROOM",
        title: "Lesson Flow & Assessments",
        detail: "Teachers publish schedules, track academic milestones, and grade exams inside one clean portal.",
        icon: "BookOpen",
      },
      {
        phase: "STEP 03 · ACCOUNTS",
        title: "Automated Fee Billing & Receipts",
        detail: "Structured term ledgers, instant digital receipts, and timely due reminders eliminate manual follow-ups.",
        icon: "Receipt",
      },
      {
        phase: "STEP 04 · HOME",
        title: "Parent & Transport Updates",
        detail: "Parents stay informed on attendance, grades, school notices, and transport alerts in real time.",
        icon: "Bell",
      },
    ],
    bannerQuote: "Every student milestone, attendance mark, and fee receipt — calmly organized.",
    motionStyle: "swing",
  },

  "pawn-billing": {
    eyebrow: "VAULT & PLEDGE BILLING ENGINE · SAAS",
    heroLabel: "KYC · Pledge Ledger · Auto Interest · Redemption",
    patternClass: "pattern-vault",
    pageBg: "#f1faf6",
    accentBg: "rgba(16, 185, 129, 0.12)",
    accentText: "#047857",
    borderTint: "rgba(16, 185, 129, 0.3)",
    darkAccent: "#34d399",
    heroShape: "pawn-diamond",
    motifs: ["Gem", "Scale", "Coins", "Receipt"],
    storyTitle: "Precision Counter-to-Vault Lifecycle",
    storySubtitle: "Built for fast, accurate pledge billing, interest slabs, and daily cashbook reconciliation.",
    storySteps: [
      {
        phase: "STEP 01 · INTAKE",
        title: "Customer KYC & Ornament Valuation",
        detail: "Capture verified customer profiles, collateral weight/description, and vault locker tags in seconds.",
        icon: "Scale",
      },
      {
        phase: "STEP 02 · ISSUE",
        title: "Instant Pledge Slip & Ticket",
        detail: "Generate clean numbered pledge receipts with principal amount, date terms, and slab rules.",
        icon: "Receipt",
      },
      {
        phase: "STEP 03 · LEDGER",
        title: "Automated Interest & Renewals",
        detail: "Calculate exact simple/compound slab interest automatically for part-payments and renewals.",
        icon: "Coins",
      },
      {
        phase: "STEP 04 · CLOSURE",
        title: "Redemption & Audit Cashbook",
        detail: "Verify final settlement, print redemption slips, and close each day with audit-ready branch totals.",
        icon: "Gem",
      },
    ],
    bannerQuote: "Every gram weighed, every rupee accounted for, every pledge traceable.",
    motionStyle: "diagonal",
  },

  "autoaudit-ai": {
    eyebrow: "AI VOICE & INVOICE DIAGNOSTICS",
    heroLabel: "Token Feedback · OCR Parsing · SLA Audits",
    patternClass: "pattern-radar",
    pageBg: "#fffaf2",
    accentBg: "rgba(245, 158, 11, 0.13)",
    accentText: "#b45309",
    borderTint: "rgba(245, 158, 11, 0.3)",
    darkAccent: "#fbbf24",
    heroShape: "radar-rings",
    motifs: ["Mic", "FileSearch", "AlertTriangle", "Wrench"],
    storyTitle: "From Customer Voice to Verified Invoice",
    storySubtitle: "Automated complaint-versus-invoice auditing across dealership service networks.",
    storySteps: [
      {
        phase: "STEP 01 · LINK",
        title: "Secure Customer Token Dispatch",
        detail: "Customers submit written or voice feedback via expiring token-specific links — no login clutter.",
        icon: "Mic",
      },
      {
        phase: "STEP 02 · EXTRACT",
        title: "AI Transcription & Invoice OCR",
        detail: "Background queues transcribe voice notes and extract structured line items from uploaded invoices.",
        icon: "FileSearch",
      },
      {
        phase: "STEP 03 · COMPARE",
        title: "Complaint vs. Invoiced Work Audit",
        detail: "AI-assisted comparison spots missed jobs, discrepancies, and unresolved service items automatically.",
        icon: "AlertTriangle",
      },
      {
        phase: "STEP 04 · ACT",
        title: "SLA Monitoring & Audit Reports",
        detail: "Dealership admins review tenant-isolated dashboards and download structured discrepancy reports.",
        icon: "Wrench",
      },
    ],
    bannerQuote: "Listen to every customer voice. Verify every invoiced line item.",
    motionStyle: "alternating",
  },

  revelo: {
    eyebrow: "USED-VEHICLE LIFECYCLE & MARKETPLACE",
    heroLabel: "Intake · Refurbish · Price · Public Marketplace",
    patternClass: "pattern-tarmac",
    pageBg: "#fff6f2",
    accentBg: "rgba(249, 115, 22, 0.12)",
    accentText: "#c2410c",
    borderTint: "rgba(249, 115, 22, 0.28)",
    darkAccent: "#fb923c",
    heroShape: "speed-torus",
    motifs: ["Car", "Gauge", "Tag", "MapPin"],
    storyTitle: "End-to-End Vehicle Transformation Track",
    storySubtitle: "Every used vehicle flows seamlessly from seller enquiry to showroom sale.",
    storySteps: [
      {
        phase: "STAGE 01 · ACQUIRE",
        title: "Seller Enquiry, Docs & Intake",
        detail: "Service advisors and inspectors log seller records, documents, and initial intake condition.",
        icon: "Car",
      },
      {
        phase: "STAGE 02 · PREP",
        title: "Parking & Refurbishment Bays",
        detail: "Track physical bay assignments, technician tasks, and quality checks in one dealership timeline.",
        icon: "Wrench",
      },
      {
        phase: "STAGE 03 · LIST",
        title: "Quality Sign-Off & Smart Pricing",
        detail: "Managers approve inspection quality, set showroom pricing, and publish directly to the marketplace.",
        icon: "Tag",
      },
      {
        phase: "STAGE 04 · SELL",
        title: "Public Discovery & Buyer Enquiries",
        detail: "Buyers browse verified listings publicly and submit enquiries directly to the dealership sales team.",
        icon: "Gauge",
      },
    ],
    bannerQuote: "One unified track from incoming seller key to delighted buyer handover.",
    motionStyle: "zoom-slide",
  },

  "pas-parts-audit": {
    eyebrow: "RACK-WISE INVENTORY & DMS RECONCILIATION",
    heroLabel: "Mobile QR Scan · Photo Proof · Variance Closure",
    patternClass: "pattern-blueprint",
    pageBg: "#f2f8fd",
    accentBg: "rgba(14, 165, 233, 0.12)",
    accentText: "#0369a1",
    borderTint: "rgba(14, 165, 233, 0.3)",
    darkAccent: "#38bdf8",
    heroShape: "scan-prism",
    motifs: ["QrCode", "Boxes", "ClipboardCheck", "BarChart3"],
    storyTitle: "Zero-Spreadsheet Parts Audit Workflow",
    storySubtitle: "Replace manual rack counts with mobile barcode/QR accuracy and photo-backed proof.",
    storySteps: [
      {
        phase: "SCAN 01 · SETUP",
        title: "Audit Team & Type Allocation",
        detail: "Coordinators organize audit squads with dedicated role-based logins per audit type.",
        icon: "Boxes",
      },
      {
        phase: "SCAN 02 · RACK",
        title: "Mobile Barcode / QR Capture",
        detail: "Record part, quantity, rack, scanner identity, timestamp, and before/after photos on the move.",
        icon: "QrCode",
      },
      {
        phase: "SCAN 03 · MATCH",
        title: "Physical vs. DMS Comparison",
        detail: "Automatically compare counted stock against DMS records to surface exact variances immediately.",
        icon: "ClipboardCheck",
      },
      {
        phase: "SCAN 04 · CLOSE",
        title: "Dashboards & Excel / PDF Export",
        detail: "Track team completion velocity and export executive reconciliation decks in one click.",
        icon: "BarChart3",
      },
    ],
    bannerQuote: "Every bin scanned. Every DMS mismatch captured with timestamped proof.",
    motionStyle: "alternating",
  },

  qualitylens: {
    eyebrow: "AI VIDEO & AUDIO QA STUDIO",
    heroLabel: "Gemini Vision · Whisper ASR · 14+ Languages",
    patternClass: "pattern-waveform",
    pageBg: "#f6f3ff",
    accentBg: "rgba(139, 92, 246, 0.12)",
    accentText: "#6d28d9",
    borderTint: "rgba(139, 92, 246, 0.3)",
    darkAccent: "#a78bfa",
    heroShape: "lens-knot",
    motifs: ["Video", "Waves", "Languages", "Award"],
    storyTitle: "Multimodal Video Auditing Pipeline",
    storySubtitle: "Auditing 100% of dealership walkarounds — backed by 14,930+ analyzed inspection records.",
    storySteps: [
      {
        phase: "NODE 01 · INGEST",
        title: "CitNOW Links & Bulk Exports",
        detail: "Processes uploaded walkaround links asynchronously without replacing workshop recording tools.",
        icon: "Video",
      },
      {
        phase: "NODE 02 · SIGNAL",
        title: "Hybrid 0.0–10.0 Quality Scoring",
        detail: "OpenCV, Librosa & Google Gemini Vision evaluate focus, shake, glare, lighting, and audio SNR.",
        icon: "Waves",
      },
      {
        phase: "NODE 03 · NLP",
        title: "Transcribe, Translate & Summarize",
        detail: "Whisper ASR + Meta NLLB-200 (14+ Indian languages) + BART-large-CNN executive summaries.",
        icon: "Languages",
      },
      {
        phase: "NODE 04 · COACH",
        title: "Quality Bands & Advisor Coaching",
        detail: "Classifies Excellent / Good / Fair / Poor to drive weekly coaching and re-record alerts.",
        icon: "Award",
      },
    ],
    bannerQuote: "From <3% spot checks to 100% intelligent video & audio assurance.",
    motionStyle: "diagonal",
  },

  "3rdeye": {
    eyebrow: "CENTRALIZED INSPECTION & MONITORING HUB",
    heroLabel: "Chassis · BIW · Assembly Oversight · AWS",
    patternClass: "pattern-radar",
    pageBg: "#f3f4ff",
    accentBg: "rgba(99, 102, 241, 0.12)",
    accentText: "#4338ca",
    borderTint: "rgba(99, 102, 241, 0.28)",
    darkAccent: "#818cf8",
    heroShape: "eye-sphere",
    motifs: ["Eye", "Radar", "ShieldCheck", "Activity"],
    storyTitle: "Unobstructed Daily Oversight",
    storySubtitle: "Centralized visibility across production inspection checkpoints and operational QA.",
    storySteps: [
      {
        phase: "LENS 01 · ACCESS",
        title: "Role-Protected Client Portal",
        detail: "Delivered via AWS S3 + CloudFront with strict role permissions for authorized QA stakeholders.",
        icon: "ShieldCheck",
      },
      {
        phase: "LENS 02 · CAPTURE",
        title: "Chassis, BIW & Assembly Forms",
        detail: "Structured daily inspection forms standardize reporting across plant and field workflows.",
        icon: "Eye",
      },
      {
        phase: "LENS 03 · MONITOR",
        title: "Centralized Oversight Dashboards",
        detail: "Bring every shift's operational activity and verification status into one crisp command view.",
        icon: "Radar",
      },
      {
        phase: "LENS 04 · VERIFY",
        title: "Continuous Quality Assurance",
        detail: "Streamline stakeholder sign-off and track inspection consistency in live production.",
        icon: "Activity",
      },
    ],
    bannerQuote: "Clear visibility turns scattered daily checks into reliable governance.",
    motionStyle: "zoom-slide",
  },

  "multi-brand-ecommerce": {
    eyebrow: "WHITE-LABEL AUTOMOTIVE COMMERCE NETWORK",
    heroLabel: "Multi-Brand Stores · Nearest-Dealer Routing",
    patternClass: "pattern-storefront",
    pageBg: "#fff3f8",
    accentBg: "rgba(236, 72, 153, 0.11)",
    accentText: "#be185d",
    borderTint: "rgba(236, 72, 153, 0.28)",
    darkAccent: "#f472b6",
    heroShape: "commerce-knot",
    motifs: ["Store", "Truck", "ShoppingBag", "CreditCard"],
    storyTitle: "White-Label Storefront to Nearest Dealer",
    storySubtitle: "Powering independent automotive brand stores — starting live with TVS Genuine Parts.",
    storySteps: [
      {
        phase: "FLOW 01 · BRAND",
        title: "No-Code Brand Store Customization",
        detail: "Admins customize navbars, footers, homepages, and categories without developer help.",
        icon: "Store",
      },
      {
        phase: "FLOW 02 · ORDER",
        title: "Genuine Parts Catalog & Checkout",
        detail: "Customers browse verified spare parts across 2W, EVs, cars, tractors, and machinery.",
        icon: "ShoppingBag",
      },
      {
        phase: "FLOW 03 · ROUTE",
        title: "Nearest-Dealer Stock Routing",
        detail: "Orders automatically dispatch to the closest authorized dealer holding available inventory.",
        icon: "Truck",
      },
      {
        phase: "FLOW 04 · INVOICE",
        title: "Branded Invoices & Revenue Sync",
        detail: "Dealers fulfill orders, issue branded invoices, and track revenue from their own portal.",
        icon: "CreditCard",
      },
    ],
    bannerQuote: "Every brand keeps its identity. Every customer order finds the closest stock.",
    motionStyle: "swing",
  },

  "grove-ecommerce": {
    eyebrow: "6-VERTICAL MULTI-DEALER MARKETPLACE",
    heroLabel: "Agri · Auto · Tech · Groceries · Apparel · Medicine",
    patternClass: "pattern-organic",
    pageBg: "#f2fbf4",
    accentBg: "rgba(22, 163, 74, 0.12)",
    accentText: "#15803d",
    borderTint: "rgba(22, 163, 74, 0.28)",
    darkAccent: "#4ade80",
    heroShape: "commerce-knot",
    motifs: ["Sprout", "Pill", "Smartphone", "Shirt"],
    storyTitle: "Six Retail Verticals, One Marketplace Core",
    storySubtitle: "From farm inputs and auto parts to compliant pharmacy orders with dealer settlements.",
    storySteps: [
      {
        phase: "HUB 01 · DISCOVER",
        title: "GPS Discovery & 6 Vertical Stores",
        detail: "Search variants by color, size, and nearby stock across Agriculture, Auto, Tech, Groceries, Clothes & Medicine.",
        icon: "Sprout",
      },
      {
        phase: "HUB 02 · ONBOARD",
        title: "Dealer KYC & Licence Compliance",
        detail: "Super Admins verify KYC, bank settlements, and medicine store licences before sellers go live.",
        icon: "Pill",
      },
      {
        phase: "HUB 03 · CHECKOUT",
        title: "UPI, Cards, NetBanking & COD",
        detail: "Persistent carts, wishlists, up to 5 saved addresses, OTP reset, and flexible payment rails.",
        icon: "Smartphone",
      },
      {
        phase: "HUB 04 · SETTLE",
        title: "Commissions & Audit Trails",
        detail: "Automated category commission calculation, dealer payouts, reviews, and support tickets.",
        icon: "Shirt",
      },
    ],
    bannerQuote: "Multi-category scale paired with strict dealer KYC and settlement control.",
    motionStyle: "alternating",
  },

  "focus-hrms-ai": {
    eyebrow: "AI-PROCTORED GLOBAL WORKFORCE SUITE",
    heroLabel: "Face Verification · Field GPS · AWS Cloud",
    patternClass: "pattern-biometric",
    pageBg: "#f9f3ff",
    accentBg: "rgba(168, 85, 247, 0.12)",
    accentText: "#7e22ce",
    borderTint: "rgba(168, 85, 247, 0.3)",
    darkAccent: "#c084fc",
    heroShape: "biometric-cage",
    motifs: ["ScanFace", "MapPin", "Clock", "Users"],
    storyTitle: "AI-Assisted Workforce Operations",
    storySubtitle: "Full employee lifecycle across Web, Desktop & Expo React Native mobile app.",
    storySteps: [
      {
        phase: "AI 01 · VERIFY",
        title: "Camera Detection & Face Verification",
        detail: "Smart attendance with live remote proctoring and transparent activity visibility.",
        icon: "ScanFace",
      },
      {
        phase: "AI 02 · FIELD",
        title: "GPS Sales Route Tracking (Mobile)",
        detail: "Field sales agents log client visits, leads, routes, and tasks via the Expo mobile app.",
        icon: "MapPin",
      },
      {
        phase: "AI 03 · PAYROLL",
        title: "Leaves, Projects & Automated Payroll",
        detail: "Unified approval flows connect shift attendance straight to payroll and payslips.",
        icon: "Clock",
      },
      {
        phase: "AI 04 · CONNECT",
        title: "Team Chat & Tiered SaaS Toggles",
        detail: "Built-in collaboration with Basic, Standard, and Premium company-level feature toggles.",
        icon: "Users",
      },
    ],
    bannerQuote: "One AWS-hosted workforce command hub built for hybrid & field teams.",
    motionStyle: "zoom-slide",
  },

  "focus-hrm-core": {
    eyebrow: "LIVE INTERNAL & MULTI-TENANT HR SAAS",
    heroLabel: "Subdomain Isolation · Shift GPS · Kanban",
    patternClass: "pattern-kanban",
    pageBg: "#f6f4ff",
    accentBg: "rgba(124, 58, 237, 0.11)",
    accentText: "#5b21b6",
    borderTint: "rgba(124, 58, 237, 0.28)",
    darkAccent: "#a78bfa",
    heroShape: "school-cube",
    motifs: ["Kanban", "Clock", "Users", "CheckCircle2"],
    storyTitle: "Focus Hub 360's Own Daily HR Engine",
    storySubtitle: "Subdomain multi-tenant HR built for privacy-first attendance and smooth delivery.",
    storySteps: [
      {
        phase: "OPS 01 · TENANT",
        title: "Subdomain Company Isolation",
        detail: "Every organization operates on its own isolated subdomain with configurable employee caps.",
        icon: "Users",
      },
      {
        phase: "OPS 02 · PUNCH",
        title: "Shift-Aware Punch-Only Location",
        detail: "Location is verified strictly at check-in and check-out — never continuously tracked.",
        icon: "Clock",
      },
      {
        phase: "OPS 03 · WORK",
        title: "Kanban Projects & Tasks",
        detail: "Teams coordinate daily tasks, responsibilities, and deliverables on clean visual boards.",
        icon: "Kanban",
      },
      {
        phase: "OPS 04 · PAY",
        title: "Payroll, Payslips & Trends",
        detail: "Auto-generates monthly payroll from attendance and approved leaves with exportable reports.",
        icon: "CheckCircle2",
      },
    ],
    bannerQuote: "Battle-tested every single day inside Focus Hub 360.",
    motionStyle: "swing",
  },

  "ops-honda-eqms": {
    eyebrow: "HMSI SHOP-FLOOR QUALITY CHECKSHEETS",
    heroLabel: "14 Operator Languages · Live Translation · EQMS",
    patternClass: "pattern-factory",
    pageBg: "#fff3f3",
    accentBg: "rgba(220, 38, 38, 0.11)",
    accentText: "#b91c1c",
    borderTint: "rgba(220, 38, 38, 0.26)",
    darkAccent: "#f87171",
    heroShape: "factory-hex",
    motifs: ["Factory", "Globe2", "ClipboardCheck", "FileSpreadsheet"],
    storyTitle: "Paperless Lineside Quality Execution",
    storySubtitle: "Engineered specifically for HMSI assembly and quality-assurance operations.",
    storySteps: [
      {
        phase: "LINE 01 · TEMPLATE",
        title: "OPS Template Import & Control",
        detail: "Standardize exact checksheet layouts digitally across lineside audits and QA stations.",
        icon: "ClipboardCheck",
      },
      {
        phase: "LINE 02 · SPEAK",
        title: "14 Operator Languages Supported",
        detail: "Shop-floor operators inspect comfortably in their native language with zero friction.",
        icon: "Globe2",
      },
      {
        phase: "LINE 03 · TRANSLATE",
        title: "Live Response Translation",
        detail: "Submitted inspection entries translate instantly for centralized audit review.",
        icon: "Factory",
      },
      {
        phase: "LINE 04 · EXPORT",
        title: "Layout-Preserving PDF & Excel",
        detail: "Export documentation retaining the original official OPS template structure pixel-for-pixel.",
        icon: "FileSpreadsheet",
      },
    ],
    bannerQuote: "Factory-grade precision across 14 languages with zero paper sheets.",
    motionStyle: "alternating",
  },

  "ib-survey": {
    eyebrow: "AUTOMOTIVE SURVEY INTELLIGENCE HUB",
    heroLabel: "Forms Ingestion · Regional Slicing · Analytics",
    patternClass: "pattern-analytics",
    pageBg: "#f2f7ff",
    accentBg: "rgba(37, 99, 235, 0.11)",
    accentText: "#1d4ed8",
    borderTint: "rgba(37, 99, 235, 0.28)",
    darkAccent: "#60a5fa",
    heroShape: "data-bars",
    motifs: ["LineChart", "FileSpreadsheet", "Globe2", "BarChart3"],
    storyTitle: "Raw Survey Sheets to Actionable Insights",
    storySubtitle: "Built by the IT Projects & Digital Solutions team for internal market intelligence.",
    storySteps: [
      {
        phase: "DATA 01 · INGEST",
        title: "Google Forms & Excel Uploads",
        detail: "Eliminates repetitive manual sheet consolidation with automated structured ingestion.",
        icon: "FileSpreadsheet",
      },
      {
        phase: "DATA 02 · STORE",
        title: "Centralized Survey Warehouse",
        detail: "Clean historical Product and Service records unified inside a single governed database.",
        icon: "BarChart3",
      },
      {
        phase: "DATA 03 · SLICE",
        title: "Multi-Dimension Interactive Filters",
        detail: "Drill by region, country, brand, model, city, and date window with role-scoped visibility.",
        icon: "Globe2",
      },
      {
        phase: "DATA 04 · REPORT",
        title: "Executive Export Dashboards",
        detail: "Deliver crystal-clear after-sales and consumer-insight reports to leadership fast.",
        icon: "LineChart",
      },
    ],
    bannerQuote: "Every regional survey voice distilled into instant strategic clarity.",
    motionStyle: "diagonal",
  },

  "quality-inspection-portal": {
    eyebrow: "ON-PREMISE EDGE YOLO & CCTV VISION",
    heroLabel: "MediaMTX · Brush Box Model · ACCEPT / REJECT",
    patternClass: "pattern-yolo",
    pageBg: "#f1f5f9",
    accentBg: "rgba(15, 23, 42, 0.1)",
    accentText: "#0f172a",
    borderTint: "rgba(14, 165, 233, 0.35)",
    darkAccent: "#38bdf8",
    heroShape: "yolo-frame",
    motifs: ["Camera", "ScanLine", "Cpu", "ShieldCheck"],
    storyTitle: "Edge AI Defect Detection Architecture",
    storySubtitle: "Self-hosted industrial portal combining live CCTV streams with computer-vision verdicts.",
    storySteps: [
      {
        phase: "EDGE 01 · STREAM",
        title: "MediaMTX Live CCTV Gateway",
        detail: "Streams factory inspection cameras straight to the React + Tailwind web command portal.",
        icon: "Camera",
      },
      {
        phase: "EDGE 02 · DETECT",
        title: "Brush Box YOLO Defect Agent",
        detail: "Detects cracks, dents, missing components, and incorrect assembly at the edge.",
        icon: "ScanLine",
      },
      {
        phase: "EDGE 03 · VERDICT",
        title: "ACCEPT · REJECT · REVIEW",
        detail: "Uploads annotated frames to S3-compatible storage and logs decisions in PostgreSQL.",
        icon: "Cpu",
      },
      {
        phase: "EDGE 04 · DEPLOY",
        title: "On-Premise or Customer AWS",
        detail: "Bundles trained models for secure self-hosting on plant servers or EC2 / RDS / CloudFront.",
        icon: "ShieldCheck",
      },
    ],
    bannerQuote: "Zero cloud dependency required — pure industrial computer vision at the line.",
    motionStyle: "zoom-slide",
  },
};

export function getProjectTheme(id: string): ProjectTheme {
  return PROJECT_THEMES[id] ?? PROJECT_THEMES["pas-parts-audit"];
}
