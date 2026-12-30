export type ProductFilter = "all" | "saas" | "ai" | "ecommerce" | "enterprise";

export interface LiveLink {
  label: string;
  url: string;
}

export interface SoftwareProduct {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  saasStatus: "SaaS Product" | "Multi-Tenant SaaS" | "SaaS-Style" | "Client-Specific" | "Internal Platform" | "On-Premise AI";
  isSaaS: boolean;
  filters: ProductFilter[];
  tagline: string;
  description: string;
  color: string;
  accent: string;
  gradient: string;
  iconKey:
    | "autoaudit"
    | "revelo"
    | "pas"
    | "opshonda"
    | "ibsurvey"
    | "qualityportal"
    | "multibrand"
    | "hrmsai"
    | "hrmcore"
    | "grove"
    | "qualitylens"
    | "thirdeye"
    | "school"
    | "pawn";
  modules: string[];
  intendedUsers: string[];
  sectors: string[];
  highlights: { label: string; value: string }[];
  availability: string;
  saasDetails: string;
  techStack?: string[];
  liveUrls: LiveLink[];
  featuredIn3D?: boolean;
  orbitPosition?: [number, number, number];
  orbitColor?: string;
}

/**
 * SINGLE SOURCE OF TRUTH — FOCUS HUB 360 FULL APPLICATION PORTFOLIO (14 PRODUCTS)
 * Security note: Demo passwords and private login credentials are intentionally excluded.
 */
export const SOFTWARE_SUITE: SoftwareProduct[] = [
  {
    id: "autoaudit-ai",
    name: "AutoAudit AI",
    shortName: "AutoAudit AI",
    badge: "AI Audit",
    saasStatus: "SaaS-Style",
    isSaaS: true,
    filters: ["saas", "ai"],
    tagline: "AI vehicle-service feedback & invoice-verification system.",
    description:
      "Records customer and vehicle details, collects written or voice feedback via secure token links, extracts invoice content, and compares customer complaints against invoiced work using AI-assisted processing — complete with discrepancy flags, downloadable reports, and background SLA monitoring.",
    color: "#f59e0b",
    accent: "#fbbf24",
    gradient: "from-amber-500 to-orange-600",
    iconKey: "autoaudit",
    modules: [
      "Written & Voice Feedback (Token Links)",
      "AI Invoice Extraction & Parsing",
      "Complaint vs. Invoice Comparison",
      "Discrepancy Detection & Audit Reports",
      "Network & Branch Dashboards",
      "Background Transcription & SLA Jobs",
    ],
    intendedUsers: [
      "Network Administrators",
      "Dealership & Service Center Staff",
      "Customers (Secure Token Links)",
    ],
    sectors: ["Automobile Service Centers", "Dealership Networks", "OEM After-Sales"],
    highlights: [
      { label: "Model", value: "Multi-Tenant" },
      { label: "Processing", value: "AI Voice + OCR" },
      { label: "Access", value: "Auth + Token Links" },
    ],
    saasDetails:
      "Multi-tenant, SaaS-style operational architecture with dealership-level tenant middleware restricting DEALER/STAFF users to their own data. Billing and subscriptions are not yet implemented.",
    availability:
      "Management console requires authentication and role permissions. Public access covers the home/presentation page and token-specific feedback/tracking links.",
    techStack: ["AI Transcription", "Invoice OCR", "Tenant Middleware", "Background Queues"],
    liveUrls: [{ label: "Open AutoAudit AI", url: "https://frontend-mg-kappa.vercel.app/" }],
    featuredIn3D: true,
    orbitPosition: [4.1, 1.0, 0.4],
    orbitColor: "#fbbf24",
  },
  {
    id: "revelo",
    name: "ReVelo",
    shortName: "ReVelo",
    badge: "Used Auto",
    saasStatus: "SaaS-Style",
    isSaaS: true,
    filters: ["saas", "ecommerce"],
    tagline: "Used-vehicle dealership operations & public marketplace.",
    description:
      "Manages the complete used-vehicle lifecycle from seller enquiry, documents, intake, and inspection through acquisition, parking, refurbishment, quality review, pricing, listing, and sale — paired with a public buyer/seller marketplace.",
    color: "#f97316",
    accent: "#fb923c",
    gradient: "from-orange-500 to-rose-600",
    iconKey: "revelo",
    modules: [
      "Seller Enquiry, Docs & Intake",
      "Vehicle Inspection & Acquisition",
      "Parking & Refurbishment Workflows",
      "Quality Review & Pricing Engine",
      "Centralized Vehicle Record Timeline",
      "Public Used-Vehicle Marketplace",
    ],
    intendedUsers: [
      "Platform & Dealership Admins",
      "Service Advisors & Inspectors",
      "Parking & Refurbishment Teams",
      "Sales Staff & Public Buyers/Sellers",
    ],
    sectors: ["Used-Vehicle Dealerships", "Auto Retail Groups", "Inspection Networks"],
    highlights: [
      { label: "Dual Portal", value: "Ops + Market" },
      { label: "Model", value: "Multi-Tenant" },
      { label: "Checkout", value: "Dealer Offline" },
    ],
    saasDetails:
      "Multi-tenant, SaaS-ready architecture supporting multiple dealerships with scoped operational records. Subscription billing and self-service onboarding are not yet active.",
    availability:
      "Operations portal is login-protected for internal/dealership roles. Marketplace browsing and buyer/seller enquiries are publicly accessible.",
    liveUrls: [
      { label: "Open Marketplace", url: "https://revelo-ecommerce.vercel.app/" },
      { label: "Operations Portal", url: "https://revelo-frontend.vercel.app/" },
    ],
    featuredIn3D: true,
    orbitPosition: [2.8, -1.0, 2.9],
    orbitColor: "#fb923c",
  },
  {
    id: "pas-parts-audit",
    name: "PAS – Parts Auditing System",
    shortName: "PAS Audit",
    badge: "Flagship",
    saasStatus: "SaaS-Style",
    isSaaS: true,
    filters: ["saas", "enterprise"],
    tagline: "End-to-end rack-wise barcode/QR parts audit & DMS reconciliation.",
    description:
      "Digitizes the parts-audit lifecycle to replace manual stock counting and spreadsheet reconciliation. Enables mobile rack-wise barcode/QR scanning, physical-vs-DMS comparison, before/after photographic evidence, discrepancy tracking, and Excel/PDF exports.",
    color: "#0ea5e9",
    accent: "#38bdf8",
    gradient: "from-sky-500 to-blue-700",
    iconKey: "pas",
    modules: [
      "Mobile Rack-Wise Barcode/QR Scanning",
      "Physical vs. DMS Reconciliation",
      "Before/After Photo & Doc Evidence",
      "Discrepancy Tracking & Audit Closure",
      "Team & Progress Analytics Dashboards",
      "Excel / PDF Audit Report Exports",
    ],
    intendedUsers: ["Admins & Coordinators", "Audit Teams & Scanners", "Inventory Analysts"],
    sectors: [
      "Automotive OEM & Dealer Networks",
      "2W / 3W & Commercial Vehicle Dealers",
      "Spare-Parts Distributors & 3PL Warehouses",
    ],
    highlights: [
      { label: "Capture", value: "QR + Photo" },
      { label: "Reconcile", value: "Physical vs DMS" },
      { label: "Exports", value: "Excel & PDF" },
    ],
    saasDetails:
      "SaaS-style browser web application with role-based logins per audit type. Multi-tenant isolation and billing/subscription modules are not documented yet.",
    availability:
      "Available via login-based routes for authorized admins, coordinators, and audit teams. No open self-registration or public purchase flow.",
    liveUrls: [{ label: "PAS Login Portal", url: "https://pas.focusengineeringapp.com/login" }],
    featuredIn3D: true,
    orbitPosition: [-0.2, 1.3, 3.8],
    orbitColor: "#38bdf8",
  },
  {
    id: "qualitylens",
    name: "QualityLens",
    shortName: "QualityLens",
    badge: "AI Video QA",
    saasStatus: "SaaS Product",
    isSaaS: true,
    filters: ["saas", "ai"],
    tagline: "AI video & audio QA and coaching for automotive walkarounds.",
    description:
      "Specialized AI quality assurance layer over CitNOW walkaround videos and bulk Excel exports. Scores video focus, shake, lighting, glare, and audio SNR on a 0.0–10.0 hybrid scale, transcribes and translates 14+ Indian languages, and delivers per-advisor coaching.",
    color: "#8b5cf6",
    accent: "#a78bfa",
    gradient: "from-violet-600 to-indigo-700",
    iconKey: "qualitylens",
    modules: [
      "Hybrid 0.0–10.0 Signal + AI Scoring",
      "Google Gemini Vision Multimodal Audit",
      "OpenAI Whisper ASR + NLLB-200 (14+ Languages)",
      "BART-large-CNN Executive Summaries",
      "Per-Advisor Coaching & Quality Bands",
      "Re-recording Alerts & Drill-downs",
    ],
    intendedUsers: ["Dealership Service Teams", "Quality Auditors", "OEM Service Ops"],
    sectors: ["Automotive Dealerships", "OEM Service Networks", "After-Sales QA"],
    highlights: [
      { label: "Coverage", value: "100% Audited" },
      { label: "Records", value: "14,930+" },
      { label: "Languages", value: "14+ Regional" },
    ],
    saasDetails:
      "Client-use SaaS platform auditing 100% of uploaded dealership walkaround videos asynchronously (compared with <3% manual spot-checking).",
    availability:
      "Available for enterprise clients through a login-protected web portal. Not sold as a general public consumer application.",
    techStack: [
      "AWS EC2",
      "FastAPI + Uvicorn",
      "OpenCV & Librosa",
      "MongoDB Atlas Dual-Replica",
      "Gemini Vision · Whisper · NLLB-200",
      "React 18 · MUI 5 · Recharts",
    ],
    liveUrls: [
      { label: "QualityLens Login", url: "https://qualitylens.focusengineeringapp.com/login" },
    ],
    featuredIn3D: true,
    orbitPosition: [-3.3, -0.8, 2.2],
    orbitColor: "#a78bfa",
  },
  {
    id: "3rdeye",
    name: "3rd Eye (3rdeye)",
    shortName: "3rd Eye",
    badge: "Enterprise QA",
    saasStatus: "Client-Specific",
    isSaaS: false,
    filters: ["enterprise"],
    tagline: "Centralized inspection & operational monitoring portal.",
    description:
      "Web-based enterprise inspection and monitoring solution giving operations and QA teams centralized visibility into daily inspection workflows — including chassis, BIW, and assembly inspections — with structured reporting and secure role-based access.",
    color: "#6366f1",
    accent: "#818cf8",
    gradient: "from-indigo-500 to-blue-700",
    iconKey: "thirdeye",
    modules: [
      "Centralized Inspection Oversight",
      "Daily Structured Reporting Forms",
      "Chassis, BIW & Assembly Workflows",
      "Executive Monitoring Dashboards",
      "Role-Based Stakeholder Access",
      "AWS CloudFront High-Speed Delivery",
    ],
    intendedUsers: [
      "Client Operations Teams",
      "Quality Assurance (QA) Teams",
      "Monitoring Stakeholders",
    ],
    sectors: ["Automotive Manufacturing", "Enterprise Operations", "Quality Governance"],
    highlights: [
      { label: "Hosting", value: "AWS S3 + CF" },
      { label: "Workflows", value: "BIW · Chassis" },
      { label: "Status", value: "In Production" },
    ],
    saasDetails:
      "Client-use enterprise/B2B platform deployed in production for ongoing inspection, QA, and monitoring workflows.",
    availability:
      "Protected client login portal with role-based permissions. Not a publicly sold consumer application.",
    techStack: ["AWS S3", "CloudFront", "Structured Forms", "RBAC"],
    liveUrls: [{ label: "3rd Eye Login", url: "https://www.focus3rdeye.com/login" }],
    featuredIn3D: true,
    orbitPosition: [-4.0, 1.1, -1.1],
    orbitColor: "#818cf8",
  },
  {
    id: "multi-brand-ecommerce",
    name: "Multi-Brand E-Commerce",
    shortName: "Auto E-Com",
    badge: "White-Label",
    saasStatus: "Multi-Tenant SaaS",
    isSaaS: true,
    filters: ["saas", "ecommerce"],
    tagline: "Multi-brand spare parts e-commerce & dealer routing network.",
    description:
      "White-label, multi-tenant commerce platform for automotive brands (2W, cars, EVs, batteries, tractors, machinery). Each brand launches an independent store with no-code customization; customer orders automatically route to the nearest dealer holding stock. TVS Genuine Parts is the first live store.",
    color: "#ec4899",
    accent: "#f472b6",
    gradient: "from-pink-500 to-rose-600",
    iconKey: "multibrand",
    modules: [
      "Independent Brand Storefronts",
      "No-Code Navbar / Footer / Home Builder",
      "Nearest-Dealer Stock Order Routing",
      "Dealer Catalogue, Pricing & Invoices",
      "Customer Order Tracking & Alerts",
      "Revenue & Multi-Brand Analytics",
    ],
    intendedUsers: ["Brand Administrators", "Authorized Dealers", "End Customers"],
    sectors: ["2W / Automotive OEMs", "EVs & Batteries", "Machinery & Genuine Spare Parts"],
    highlights: [
      { label: "First Live", value: "TVS Genuine" },
      { label: "Architecture", value: "White-Label" },
      { label: "Routing", value: "Nearest Dealer" },
    ],
    saasDetails:
      "True multi-brand, multi-tenant white-label SaaS platform with independent stores, dealers, admins, and isolated data. Subscription pricing is not listed publicly.",
    availability:
      "Customer-facing brand storefronts are public. Admin and dealer dashboards require authenticated roles.",
    liveUrls: [{ label: "Open Live Store", url: "https://autoecom-three.vercel.app/" }],
    featuredIn3D: true,
    orbitPosition: [-1.8, -1.1, -3.5],
    orbitColor: "#f472b6",
  },
  {
    id: "school-management",
    name: "School Management Software",
    shortName: "School ERP",
    badge: "SaaS Product",
    saasStatus: "SaaS Product",
    isSaaS: true,
    filters: ["saas"],
    tagline: "Complete multi-campus digital ERP for modern schools.",
    description:
      "A unified SaaS campus management platform connecting administrators, teachers, parents, and students — covering admissions, automated attendance, timetables, fee billing, exams, report cards, transport tracking, and instant communication.",
    color: "#06b6d4",
    accent: "#22d3ee",
    gradient: "from-cyan-500 to-sky-600",
    iconKey: "school",
    modules: [
      "Admissions & Student Lifecycle",
      "Smart Attendance & Timetables",
      "Fee Billing, Receipts & Dues",
      "Exams, Grading & Report Cards",
      "Parent & Teacher Portals",
      "Transport & Campus Notifications",
    ],
    intendedUsers: ["School Administrators", "Teachers & Staff", "Parents & Students"],
    sectors: ["K-12 Schools", "Educational Trusts", "Training Academies"],
    highlights: [
      { label: "Type", value: "SaaS Product" },
      { label: "Portals", value: "Admin · Staff · Parent" },
      { label: "Rollout", value: "Cloud Ready" },
    ],
    saasDetails:
      "Cloud-delivered SaaS product built for single schools and multi-campus institutions with role-based portals and scalable onboarding.",
    availability:
      "Available as a Focus Hub 360 SaaS product — request a guided demo for institutional onboarding and module configuration.",
    liveUrls: [],
    featuredIn3D: true,
    orbitPosition: [1.9, 1.2, -3.4],
    orbitColor: "#22d3ee",
  },
  {
    id: "pawn-billing",
    name: "Pawn Billing Software",
    shortName: "Pawn Billing",
    badge: "SaaS Product",
    saasStatus: "SaaS Product",
    isSaaS: true,
    filters: ["saas"],
    tagline: "Secure pledge ledger, interest & redemption billing SaaS.",
    description:
      "Purpose-built SaaS billing and pledge-tracking software for pawn brokers and gold/collateral loan counters. Automates customer KYC, pledge receipts, flexible interest slabs, renewals, part-payments, redemptions, auction alerts, and daily cashbook reconciliation.",
    color: "#10b981",
    accent: "#34d399",
    gradient: "from-emerald-500 to-teal-700",
    iconKey: "pawn",
    modules: [
      "Pledge Creation & Collateral Vault",
      "Automated Interest & Slab Calculations",
      "Renewals, Top-Ups & Part Payments",
      "Instant Redemption & Print Receipts",
      "Customer KYC & Reminder Alerts",
      "Daily Cashbook & Audit Ledgers",
    ],
    intendedUsers: ["Store Owners & Admins", "Billing Cashiers", "Branch Auditors"],
    sectors: ["Pawn Shops", "Gold Loan Counters", "Collateral Lending Branches"],
    highlights: [
      { label: "Type", value: "SaaS Product" },
      { label: "Billing", value: "Auto Interest" },
      { label: "Audit", value: "Daily Ledger" },
    ],
    saasDetails:
      "Dedicated SaaS product designed for fast counter billing, accurate interest ledgers, and multi-branch pledge tracking.",
    availability:
      "Available as a Focus Hub 360 SaaS product — contact our team for branch setup, demo walkthrough, and onboarding.",
    liveUrls: [],
    featuredIn3D: true,
    orbitPosition: [3.8, -0.5, -2.0],
    orbitColor: "#34d399",
  },
  {
    id: "focus-hrms-ai",
    name: "Focus HRMS (AI Camera Detection)",
    shortName: "HRMS AI",
    badge: "AI Edition",
    saasStatus: "Multi-Tenant SaaS",
    isSaaS: true,
    filters: ["saas", "ai"],
    tagline: "Advanced workforce suite with AI face verification & proctoring.",
    description:
      "Next-generation HR and workforce platform on AWS Cloud covering onboarding to offboarding with AI camera detection, face verification, remote proctoring, GPS field-sales tracking (Expo React Native app), desktop activity logs, payroll, tasks, and team chat.",
    color: "#a855f7",
    accent: "#c084fc",
    gradient: "from-purple-600 to-fuchsia-600",
    iconKey: "hrmsai",
    modules: [
      "AI Camera Detection & Face Verification",
      "Live Remote Employee Proctoring",
      "GPS Field Sales Route Tracking (Mobile)",
      "Desktop Activity Logs & Smart Attendance",
      "Payroll, Leaves, Projects & Tasks",
      "Built-In Team Chat & Collaboration",
    ],
    intendedUsers: ["Company Admins", "HR Managers", "Employees", "Field Sales Agents"],
    sectors: ["IT & SaaS", "Telecom & Real Estate", "FMCG, Pharma & Logistics", "B2B Sales"],
    highlights: [
      { label: "Plans", value: "Basic · Std · Pro" },
      { label: "Platforms", value: "Web · Desk · Mobile" },
      { label: "Cloud", value: "AWS Hosted" },
    ],
    saasDetails:
      "Multi-company SaaS featuring Basic, Standard, and Premium feature-toggled plans. Payment gateway and automated online checkout are not yet integrated.",
    availability:
      "Designed for external enterprise clients via authenticated role-based access (web, desktop, and Expo React Native mobile app).",
    techStack: ["AWS Cloud", "AI Face Detection", "Expo React Native", "Feature Toggles"],
    liveUrls: [{ label: "Open Focus HRMS", url: "https://focushrm.vercel.app" }],
  },
  {
    id: "focus-hrm-core",
    name: "HRM (Used by Focus Hub 360)",
    shortName: "Focus HRM",
    badge: "Internal Live",
    saasStatus: "Multi-Tenant SaaS",
    isSaaS: true,
    filters: ["saas", "enterprise"],
    tagline: "Subdomain multi-tenant HR, shift attendance & Kanban platform.",
    description:
      "Actively used inside Focus Hub 360 — a privacy-respecting HR management platform featuring shift-aware location check-in/out (captured only at punch time, never continuously tracked), leave approvals, automated payroll & payslips, and Kanban project boards.",
    color: "#7c3aed",
    accent: "#a78bfa",
    gradient: "from-violet-500 to-purple-700",
    iconKey: "hrmcore",
    modules: [
      "Subdomain Tenant Isolation",
      "Shift-Aware Check-In / Out Location",
      "Leave Approvals & Payroll Generation",
      "Downloadable Payslips & HR Reports",
      "Kanban Projects & Task Tracking",
      "Cross-Company Super Admin Analytics",
    ],
    intendedUsers: ["Super Admins", "Company Admins", "Managers & Team Leads", "Employees"],
    sectors: ["Focus Hub 360 Internal", "Multi-Branch Enterprises", "Growing Teams"],
    highlights: [
      { label: "Plans", value: "Free to Enterprise" },
      { label: "Privacy", value: "Punch-Only GPS" },
      { label: "Status", value: "In Active Use" },
    ],
    saasDetails:
      "Multi-tenant SaaS with per-company subdomains, configurable employee limits, and Free/Basic/Premium/Enterprise tiers assigned by Super Admin.",
    availability:
      "Actively deployed for Focus Hub 360. New companies are onboarded by the Super Admin — no public self-service checkout.",
    liveUrls: [{ label: "Focus HRM Login", url: "https://hrm.focusengineeringapp.com/" }],
  },
  {
    id: "grove-ecommerce",
    name: "GROVE Multi-Category E-Commerce",
    shortName: "GROVE Market",
    badge: "6 Categories",
    saasStatus: "SaaS-Style",
    isSaaS: true,
    filters: ["saas", "ecommerce"],
    tagline: "B2C & B2B multi-dealer marketplace across 6 retail verticals.",
    description:
      "Full-featured marketplace covering Agriculture, Automotive Parts, Electronics, Groceries, Apparel, and Medicine — with GPS discovery, variants, UPI/Card/NetBanking/COD checkout, dealer KYC onboarding, medicine licence compliance, and commission settlements.",
    color: "#16a34a",
    accent: "#4ade80",
    gradient: "from-green-500 to-emerald-700",
    iconKey: "grove",
    modules: [
      "6 Vertical Marketplaces (Agri to Medicine)",
      "GPS Discovery & Color/Size Variants",
      "UPI, Cards, NetBanking & COD Checkout",
      "Dealer Onboarding, KYC & Licence Checks",
      "Category Commission & Bank Settlements",
      "Wishlist, Reviews & Support Tickets",
    ],
    intendedUsers: ["Super Administrators", "Authorized Dealers", "B2C & B2B Customers"],
    sectors: ["Agriculture", "Auto Parts", "Electronics", "Groceries · Apparel · Medicine"],
    highlights: [
      { label: "Categories", value: "6 Verticals" },
      { label: "Payments", value: "UPI · Card · COD" },
      { label: "Compliance", value: "KYC + Licences" },
    ],
    saasDetails:
      "Multi-dealer operational model with JWT role scoping and marketplace category commissions + settlements (no recurring SaaS subscription checkout).",
    availability:
      "Homepage, 6 category stores, product pages, OTP reset, and Become a Dealer form are public. Dealer & Admin portals require authorized login.",
    techStack: ["JWT RBAC", "GPS Discovery", "EmailJS", "Settlement Engine"],
    liveUrls: [
      { label: "Open GROVE Market", url: "https://multi-brand-ecommerce-fe.vercel.app/" },
    ],
  },
  {
    id: "ops-honda-eqms",
    name: "OPS Honda (EQMS)",
    shortName: "OPS Honda",
    badge: "Client Build",
    saasStatus: "Client-Specific",
    isSaaS: false,
    filters: ["enterprise"],
    tagline: "Template-driven shop-floor quality checksheets in 14 languages.",
    description:
      "Built exclusively for HMSI to replace paper quality checksheets and lineside audits. Offers OPS template import/export, digital shop-floor inspections, 14 operator languages with live translation of responses, and layout-preserving PDF/Excel exports.",
    color: "#dc2626",
    accent: "#f87171",
    gradient: "from-red-500 to-rose-700",
    iconKey: "opshonda",
    modules: [
      "OPS Template Import, Export & Control",
      "Digital Lineside Audits & Checksheets",
      "14 Operator Languages + Live Translation",
      "Original-Layout PDF & Excel Export",
      "Standardized Inspection Documentation",
    ],
    intendedUsers: ["Shop-Floor Operators", "Quality Assurance Staff", "Plant Auditors"],
    sectors: [
      "Automotive & 2W Manufacturing",
      "Component Manufacturing",
      "Industrial Assembly & QA",
    ],
    highlights: [
      { label: "Client", value: "HMSI Build" },
      { label: "Languages", value: "14 Supported" },
      { label: "Export", value: "Exact Layout" },
    ],
    saasDetails:
      "Dedicated client-specific web application built for HMSI operations — not offered as a general multi-tenant SaaS product.",
    availability:
      "Client-deployed web portal for authorized HMSI plant users. Not available for public purchase.",
    liveUrls: [
      { label: "EQMS Login Portal", url: "https://opshonda.focusengineeringapp.com/login" },
    ],
  },
  {
    id: "ib-survey",
    name: "IB Survey Data Platform",
    shortName: "IB Survey",
    badge: "Internal BI",
    saasStatus: "Internal Platform",
    isSaaS: false,
    filters: ["enterprise"],
    tagline: "Centralized vehicle survey processing & analytics platform.",
    description:
      "Automates collection and analysis of vehicle survey responses from Google Forms and Excel uploads. Centralizes records into interactive Product & Service dashboards with region, country, brand, model, city, and date slicing.",
    color: "#2563eb",
    accent: "#60a5fa",
    gradient: "from-blue-600 to-cyan-600",
    iconKey: "ibsurvey",
    modules: [
      "Google Forms & Excel Data Ingestion",
      "Centralized Survey Record Warehouse",
      "Product & Service Analysis Dashboards",
      "Region, Country, Brand & Model Filters",
      "Role-Scoped Data Visibility",
      "Automated Report Exports",
    ],
    intendedUsers: [
      "Automotive Market Research",
      "Consumer Insights & Analysts",
      "Sales & After-Sales Teams",
    ],
    sectors: ["Automotive OEMs", "Market Research", "After-Sales Analytics"],
    highlights: [
      { label: "Scope", value: "Internal Tool" },
      { label: "Access", value: "Region Scoped" },
      { label: "Inputs", value: "Forms + Excel" },
    ],
    saasDetails:
      "Internal web platform created by the IT Projects & Digital Solutions team. Not sold as a subscription service.",
    availability:
      "Internal role-based login only; users see only the regions and countries authorized for their role.",
    liveUrls: [
      { label: "IB Survey Login", url: "https://ib.focusengineeringapp.com/login" },
    ],
  },
  {
    id: "quality-inspection-portal",
    name: "Quality Inspection Portal",
    shortName: "Vision QC",
    badge: "Edge YOLO",
    saasStatus: "On-Premise AI",
    isSaaS: false,
    filters: ["ai", "enterprise"],
    tagline: "Self-hosted CCTV streaming & edge YOLO defect inspection.",
    description:
      "Full-stack industrial quality control portal integrating live CCTV streams via MediaMTX with an edge YOLO inspection agent that uploads frames and posts ACCEPT / REJECT / REVIEW verdicts — including Brush Box defect datasets (cracks, dents, missing parts, wrong assembly).",
    color: "#0f172a",
    accent: "#38bdf8",
    gradient: "from-slate-800 to-sky-800",
    iconKey: "qualityportal",
    modules: [
      "Live CCTV Streaming (MediaMTX Gateway)",
      "Edge YOLO Defect Detection Agent",
      "ACCEPT / REJECT / REVIEW Verdicts",
      "Brush Box Defect Model & Datasets",
      "Device Management & Site Ops",
      "S3-Compatible Image & Model Vault",
    ],
    intendedUsers: [
      "Inspectors & Device Operators",
      "Site Administrators",
      "ML Engineers & Developers",
    ],
    sectors: ["Industrial Manufacturing", "Assembly Lines", "On-Premise Plant QA"],
    highlights: [
      { label: "Status", value: "1 Inspection Live" },
      { label: "Engine", value: "Edge YOLO AI" },
      { label: "Deploy", value: "On-Prem / AWS" },
    ],
    saasDetails:
      "On-premise, self-hosted industrial system deployable on customer infrastructure (AWS EC2, RDS, S3, CloudFront). Not sold as a SaaS service.",
    availability:
      "Internal & enterprise deployment only (local demo at localhost:5173; no public login URL). Model files are bundled with the system.",
    techStack: [
      "React + Tailwind",
      "FastAPI + PostgreSQL",
      "MediaMTX CCTV",
      "Edge YOLO",
      "S3-Compatible Storage",
    ],
    liveUrls: [],
  },
];

export const ABOUT_CONTENT = {
  heading: "About Focus Hub 360",
  headline: "Delivering Operational Excellence and Sustainable Business Results.",
  sublead:
    "At Focus Hub 360, we believe growth is driven by clarity, capability, and execution.",
  paragraphs: [
    "We work closely with leadership teams to identify challenges, design practical solutions, and support implementation across business processes, digital systems, people capabilities, and governance frameworks.",
    "Our approach blends engineering rigor, strategic insight, and digital innovation, ensuring every engagement delivers tangible business outcomes.",
  ],
  stats: [
    {
      value: 500,
      suffix: "+",
      label: "Successful Projects",
      sublabel: "Delivered across automotive & engineering",
      color: "var(--brand-blue)",
    },
    {
      value: 18,
      suffix: "+",
      label: "Years of Operations",
      sublabel: "Continuous leadership & on-ground execution",
      color: "var(--brand-cyan)",
    },
    {
      value: 100,
      suffix: "+",
      label: "Multi-country Client Presence",
      sublabel: "UAE, India, Australia, GCC, and ASEAN",
      color: "var(--brand-pink)",
    },
  ],
};

export const CONTACT_INFO = {
  email: "info@focusengineering.in",
  phoneSummary: "UAE: +971 50 528 6755 · India: +91 9686679955",
  whatsappUrl: "https://wa.me/971505286755",
  linkedinUrl: "https://linkedin.com/",
  footerTagline:
    "Multidisciplinary business transformation, auditing, capability building, and technology partner serving automotive OEMs, suppliers, and global enterprises.",
  sisterDomains: [
    "focustechnologies.ae",
    "focusonskill.com",
    "focusfc.com.au",
  ],
  offices: [
    {
      id: "uae",
      label: "CORPORATE OFFICE — MIDDLE EAST (UAE)",
      addressLine1: "48 Burj Gate, 1609 — Sofitel Building,",
      addressLine2: "Dubai Downtown, Dubai",
      meta: "+971 50 528 6755",
      isBadge: false,
      icon: "phone" as const,
      accent: "#38bdf8",
    },
    {
      id: "india",
      label: "REGIONAL OFFICE — INDIA",
      addressLine1: "149, Thangam Nagar,",
      addressLine2: "Gudiyattam, Tamil Nadu, India",
      meta: "+91 9686679955",
      isBadge: false,
      icon: "phone" as const,
      accent: "#2dd4bf",
    },
    {
      id: "australia",
      label: "REGIONAL OFFICE — AUSTRALIA",
      addressLine1: "12 Tussock St, Aintree VIC 3336,",
      addressLine2: "Victoria, Australia",
      meta: "Active Field Engagement",
      isBadge: true,
      icon: "dot" as const,
      accent: "#38bdf8",
    },
    {
      id: "training",
      label: "CORPORATE TRAINING CENTRE",
      addressLine1: "Old No. 13, New No. 40, Murugan Temple Stop,",
      addressLine2: "Athanavoor Main Road, Yelagiri Hills - 635853",
      meta: "Focus Learning Academy",
      isBadge: true,
      icon: "dot" as const,
      accent: "#2dd4bf",
    },
  ],
};

export const AI_PROMPTS = [
  {
    prompt: "Summarize QualityLens performance",
    response:
      "QualityLens audits 100% of uploaded CitNOW walkaround videos (vs <3% manual spot-checks) using Gemini Vision, Whisper ASR & NLLB-200 across 14+ Indian languages — backed by 14,930+ analyzed inspection records.",
    badge: "QualityLens · Dual-Cluster AI",
  },
  {
    prompt: "How does AutoAudit AI verify invoices?",
    response:
      "AutoAudit AI collects written or voice feedback via secure token links, extracts invoice line items with AI OCR, compares complaints against billed work, and flags discrepancies with SLA alerts.",
    badge: "AutoAudit AI · Service Audit",
  },
  {
    prompt: "Explain Multi-Brand E-Commerce routing",
    response:
      "Each brand (starting with TVS Genuine Parts) gets a white-label store. Customer orders automatically route to the nearest authorized dealer holding stock, complete with branded invoices.",
    badge: "Auto E-Com · Multi-Tenant",
  },
  {
    prompt: "Tell me about School & Pawn SaaS",
    response:
      "Focus Hub 360 offers two dedicated SaaS suites: School Management Software (admissions, fees, exams, parent portal) and Pawn Billing Software (pledge vault, automated interest slabs, KYC & redemption ledgers).",
    badge: "Focus SaaS · Product Suite",
  },
];
