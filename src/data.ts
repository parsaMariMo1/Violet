import { Phase, RiskItem, StatItem, ArchitectureNode, ProductField, VisualDirection } from "./types";

export const STATS_DATA: StatItem[] = [
  { id: "stat-models", value: "1000+", label: "Watch Models Managed" },
  { id: "stat-images", value: "4000+", label: "Product Media Frames" },
  { id: "stat-core", value: "One Unified Core", label: "Centralized Sync Architecture" }
];

export const PROBLEM_RISKS = [
  "Disconnected public website and private B2B systems",
  "Duplicate or out-of-sync product sheets & details",
  "Inconsistent international brand status representation",
  "Manual wholesale workflows & slow PDF-based quoting",
  "Weak product collection media governance & access",
  "Complex multi-tier localization (EN / RU / AR)",
  "Delivery scope creep without validated phasing gates"
];

export const RISKS_AND_CONTROLS: RiskItem[] = [
  {
    id: "risk-disconnected",
    risk: "Disconnected systems (Sales & Brand)",
    control: "Unified content & catalog database core powering both frontends instantly."
  },
  {
    id: "risk-heavy",
    risk: "Visual heaviness & slow load speeds",
    control: "A strict web performance budget, GPU-friendly transforms, and optimized assets."
  },
  {
    id: "risk-messy-data",
    risk: "Messy product and series classifications",
    control: "Our lightweight PIM structure configured during Phase 03 before server coding."
  },
  {
    id: "risk-multilingual",
    risk: "Multilingual alignment inconsistencies",
    control: "Hreflang-ready structure and integrated schema-based localization fields on the database layer."
  },
  {
    id: "risk-b2b-complexity",
    risk: "B2B scope and wholesale portal over-engineering",
    control: "An MVP-first workflow focusing on user authentication, bulk adding, catalog search, and PDF proforma requests."
  },
  {
    id: "risk-weak-brand",
    risk: "Weak brand premium status verification",
    control: "Rigorous digital brand discovery sprint to map copy and typography assets to genuine heritage stories."
  },
  {
    id: "risk-scope-creep",
    risk: "Uncontrolled scope expansion mid-project",
    control: "Rigid phased delivery gates with signed validation at each sprint completion (Phases 01-07)."
  }
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "core",
    label: "Unified Violet Core",
    category: "core",
    description: "The intelligent administrative database brain that synchronizes watch models, catalog metadata, assets, user levels, and order pipelines.",
    x: 50,
    y: 50,
    connections: ["prod-data", "media-lib", "multi-cms", "user-acc", "b2b-orders", "analytics", "admin-ctrl"]
  },
  {
    id: "prod-data",
    label: "Product Catalog PIM",
    category: "input",
    description: "Structured attributes for 1000+ watch models including case dimensions, water resistance, variant groups, translations, and wholesale tiered tiers.",
    x: 50,
    y: 15,
    connections: []
  },
  {
    id: "media-lib",
    label: "Media Asset Manager",
    category: "input",
    description: "Secure folder structure managing 4000+ high-fidelity frames, dial close-ups, and movement videos linked directly to SKU codes.",
    x: 82,
    y: 25,
    connections: []
  },
  {
    id: "multi-cms",
    label: "Multilingual Engine",
    category: "input",
    description: "Localized copy matrices supporting parallel LTR English, Russian, and native RTL Arabic structures without template distortion.",
    x: 85,
    y: 65,
    connections: []
  },
  {
    id: "user-acc",
    label: "B2B Access Controller",
    category: "b2b",
    description: "Manages wholesale user registration, vetted partner tiers, and dynamic discount structures linked to order quantities.",
    x: 50,
    y: 85,
    connections: ["b2b-portal"]
  },
  {
    id: "b2b-orders",
    label: "Request & Cart Engine",
    category: "b2b",
    description: "Captures bulk wholesale buy lists, checks minimum order quantities (MOQ), and auto-generates proforma invoices instantly.",
    x: 18,
    y: 65,
    connections: ["b2b-portal"]
  },
  {
    id: "analytics",
    label: "BI & Performance Audit",
    category: "input",
    description: "Monitors visitor visual interest, high-demand B2B watch lines, catalog search gaps, and system latency details.",
    x: 15,
    y: 25,
    connections: []
  },
  {
    id: "admin-ctrl",
    label: "Central Control Board",
    category: "core",
    description: "Secure executive cockpit for operations team to manage CMS, update wholesale prices, verify B2B clients, and export CSV catalog reports.",
    x: 32,
    y: 40,
    connections: []
  },
  {
    id: "brand-site",
    label: "Cinematic Brand Site",
    category: "output",
    description: "A fast, editorial public viewport highlighting brand legacy, craft details, stunning product galleries, and interactive collections.",
    x: 110,
    y: 42,
    connections: []
  },
  {
    id: "b2b-portal",
    label: "Operational B2B Portal",
    category: "output",
    description: "A speedy, high-efficiency system interface for certified global partners to execute volume bulk orders without manual friction.",
    x: -10,
    y: 58,
    connections: []
  }
];

export const VISUAL_DIRECTIONS: VisualDirection[] = [
  {
    title: "Macro Product Presence",
    description: "Massive editorial viewports focusing on fine details — the bezel brush, dial typography, and sweeping second hand.",
    visualLabel: "MACRO_ZOOM_DIAL"
  },
  {
    title: "Controlled Motion",
    description: "Cinematic animations triggered solely by user scroll, communicating mechanical weight, precision, and luxury.",
    visualLabel: "BEZEL_FPS_ROTATE"
  },
  {
    title: "Liquid Glass Interface",
    description: "Deep content container layers with translucent glass filters, gleaming structural borders, and dark visual separation.",
    visualLabel: "BACKDROP_BLUR_45X"
  },
  {
    title: "Editorial Storytelling",
    description: "Replacing endless scrolling list grids with dynamic, spacious, and high-fashion watch collection feature covers.",
    visualLabel: "SERIES_NARRATIVE_L2"
  },
  {
    title: "Scroll Product Reveals",
    description: "Watch models slowly slide in and split into outer-chassis and inner mechanical wireframes as the scroll sequence scrub repeats.",
    visualLabel: "CHASSIS_WIRE_PARALLAX"
  },
  {
    title: "Premium Dark UI",
    description: "Sleek slate-black backgrounds that emphasize jewelry reflections, polished diamonds, and rich precious metals.",
    visualLabel: "HEX_#050505_CANVAS"
  },
  {
    title: "High-Contrast Typography",
    description: "Oversized Space Grotesk title arrangements contrasting beautifully with structured, technical JetBrains Mono metadata indices.",
    visualLabel: "KERNING_TIGHT_HEAVY"
  },
  {
    title: "Campaign-Ready Layouts",
    description: "Flexible full-bleed hero modules designed to sync perfectly with seasonal campaigns, product line launches, and key milestones.",
    visualLabel: "GRID_BLEED_PROTOTYPE"
  }
];

export const PRODUCT_CATALOG_FIELDS: ProductField[] = [
  { field: "SKU / Model Number", description: "Alpha-numeric unique identifier", importance: "Enables absolute lookup synchronization across public and wholesale channels." },
  { field: "Variant Group", description: "Links different colorways of the exact timepiece", importance: "Groups dial/strap variants under a single primary collection." },
  { field: "Collection / Series", description: "Design family category (e.g., Vanguard, Chrono)", importance: "Powers brand landing page filters and strategic series narratives." },
  { field: "Gender / Target", description: "Mens, Womens, Unisex", importance: "Drives customer acquisition routing and catalog query results." },
  { field: "Movement", description: "Automatic, Quartz, Mechanical manual", importance: "Crucial horological spec highlighting craft level and pricing brackets." },
  { field: "Case Material", description: "316L Steel, Titanium, Carbon fiber, Gold-plated", importance: "Direct luxury metric; essential indicator for physical feel." },
  { field: "Strap Material", description: "Alligator leather, Rubber strap, Mesh steel, Oyster band", importance: "Identifies watch configuration customization options." },
  { field: "Case Dimension / Size", description: "E.g., 41mm, 38mm", importance: "Determines physical fit and is a priority search filter." },
  { field: "Water Resistance", description: "50m, 100m, 200m (Diver spec)", importance: "Communicates technical sports utility and mechanical durability." },
  { field: "Dial Color & Glass Type", description: "Emerald Sunburst, Sapphire crystal with AR coat", importance: "Influences aesthetic visual choice and structural luxury score." },
  { field: "B2B Price & Tier Levels", description: "Dynamic pricing per verified partner level", importance: "Requires secure database restriction; hidden from public visitors." },
  { field: "Minimum Order Qty (MOQ)", description: "Wholesale operational threshold", importance: "Enforces strict ordering validation in the private request cart." },
  { field: "Multilingual Content Core", description: "Titles, summaries, stories in EN / RU / AR", importance: "Centralizes international localization to maintain SEO indexing integrity." }
];

export const B2B_PORTAL_FLOW = [
  { step: "01", name: "Approved User Only", detail: "Authorized wholesale partners enter secure authentication gates. Public visits are standard." },
  { step: "02", name: "High-Speed B2B Catalog", detail: "Dense, functional inventory table with lightning-fast keyword search, filters, and current availability status." },
  { step: "03", name: "Tiered Product Detail", detail: "See exact wholesale price, tiered discounts based on volume, and mandatory MOQ limitations." },
  { step: "04", name: "Request Cart Builder", detail: "Add multiple watch models, customize quantity thresholds, and validate order parameters instantly." },
  { step: "05", name: "Proforma Invoice PDF", detail: "Auto-generate a secure branding-designed PDF proforma containing calculated pricing and dynamic wire-transfer bank details." },
  { step: "06", name: "Order Tracking Panel", detail: "Review pending request review, dispatch status, tracking numbers, and historical shipment sheets." },
  { step: "07", name: "Operational Admin Cockpit", detail: "Internal tools for Violet staff to approve requests, edit inventory metadata, alter user client tiers, and output spreadsheets." }
];

export const MULTILINGUAL_SEO_BLOCKS = [
  { lang: "EN", title: "English Engine", slug: "/en", text: "Global language reference. Clean, minimal typography layout set to Space Grotesk alignment with standard LTR flow.", textDirection: "ltr" },
  { lang: "RU", title: "Cyrillic Sync", slug: "/ru", text: "Targeting strategic Baltic, Eurasian, and East European wholesale channels with custom translated string sets and clean layouts.", textDirection: "ltr" },
  { lang: "AR", title: "RTL Arab Typography", slug: "/ar", text: "حضور سينمائي راقٍ. Fully mirrored column directions, localized typography assets, and beautiful right-to-left UI alignment.", textDirection: "rtl" }
];

export const SECURITY_ACCESSIBILITY = [
  { id: "sec-1", title: "Secure Authentication Access", desc: "Hardened email/pass and multi-factor logins for vetted wholesale distributors with instant token expiration rules." },
  { id: "sec-2", title: "Role-Based Data Partitioning", desc: "Complete partition logic. Public browsers can never fetch wholesale prices or database schemas containing client catalogs." },
  { id: "sec-3", title: "Full Keyboard Navigation Flow", desc: "Every interactive card, button, modal dialog, and selector index is completely navigable using native Tab keys." },
  { id: "sec-4", title: "Reduced-Motion Animation Gate", desc: "A toggle control allowing clients with motion sensitivity to immediately skip GSAP scrub triggers and view crisp static lists." },
  { id: "sec-5", title: "Admin Operations Trail Log", desc: "Cryptographic operational ledger recording all watch price edits, user validations, and export sheets." },
  { id: "sec-6", title: "Contrast-Disciplined Typography", desc: "Absolute compliance to AAA contrast levels. Black-and-charcoal body backdrops are layered with custom smoke-white highlights." }
];

export const ROADMAP_PHASES: Phase[] = [
  {
    id: "phase-1",
    numberLabel: "01",
    title: "Discovery & Scope Control",
    subtitle: "Strategic Foundations & Goal De-risking",
    goal: "Completely map out and audit existing data formats to lock down client criteria and secure the project delivery budget.",
    deliverables: [
      "Face-to-face workshop & direct stakeholder alignment dashboard",
      "Comprehensive product data audit (verifying current XLS structure)",
      "B2B ordering workflow schema & physical process diagram",
      "Quantitative risk register & contingency plan declaration",
      "Minimum Viable Product (MVP) core boundaries sheet",
      "Formal budget verification, gate metrics, and calendar alignment"
    ]
  },
  {
    id: "phase-2",
    numberLabel: "02",
    title: "Digital Brand System",
    subtitle: "Brand Book & Screen Graphics Identity",
    goal: "Establish the ultimate visual operating guidelines for Violet's public and private interfaces prior to writing code views.",
    deliverables: [
      "PXLART Art Direction guide containing exclusive presentation proofs",
      "Rigorous Space Grotesk & JetBrains Mono typography hierarchy",
      "Liquid glass design standards (opacity, blur ratios, hover scales)",
      "Choreographed kinetic motion principles (scroll triggers, ease, speeds)",
      "High-contrast product mockup assets & watch framing grid",
      "RTL/LTR mirror grid interface matrix specifically for Arabic support"
    ]
  },
  {
    id: "phase-3",
    numberLabel: "03",
    title: "Product Data Architecture",
    subtitle: "Product PIM Schema & Meta-data Mapping",
    goal: "Design and implement the ultimate database blueprint for custom watch models before establishing backends.",
    deliverables: [
      "1000+ watch model classification taxonomy",
      "SKU and color variant mapping template",
      "Required spec attribute dictionary (movement, bezel, indices, water resistance)",
      "High-fidelity media file naming guidelines (matching SKUs to raw assets)",
      "Bulk catalog import spreadsheets and automation script layouts",
      "Parallel localization translation content field layout sheet"
    ]
  },
  {
    id: "phase-4",
    numberLabel: "04",
    title: "Cinematic Website Prototype",
    subtitle: "Horological Visual Experience Proof",
    goal: "Assemble an interactive high-contrast interface concept representing the design ambition for review.",
    deliverables: [
      "Immersive hero module with smooth watch chassis reveal",
      "ScrollTrigger interactive product timeline mockup with custom timelines",
      "Staggered collection grid entrance animations and parallax shifts",
      "Responsive navigation status tracking showing user attention states",
      "Full performance audit & CPU budget dashboard showing 60 FPS compliance"
    ]
  },
  {
    id: "phase-5",
    numberLabel: "05",
    title: "Brand Website MVP",
    subtitle: "Public Cinematic Interface Launch",
    goal: "Launch the production-grade digital flagship showcase, securing supreme international brand credibility.",
    deliverables: [
      "Responsive public landing page, interactive timeline, and index catalog",
      "Immersive watch model detailing pages containing responsive gallery matrices",
      "Dedicated About Violet story page highlighting physical atelier craftsmanship",
      "Advanced fast-filtering system based on horology specs",
      "Schema-integrated headless CMS with localization translation arrays",
      "Validated SEO metadata layout conforming to global crawl index standards"
    ]
  },
  {
    id: "phase-6",
    numberLabel: "06",
    title: "B2B Portal MVP",
    subtitle: "Wholesale Order Velocity Engine",
    goal: "Release the secure operation center for authorized dealers to place volume bulk watch requests instantly.",
    deliverables: [
      "Rigid login screen & verified partner state authorization router",
      "Information-dense watch list table with SKU keyword filter",
      "Wholesale price tier module and volume MOQ cart calculator",
      "Automated proforma invoice PDF generation engine with secure payment fields",
      "Order status timeline tracker dashboard showing backend check stages",
      "Spreadsheet export system for catalogs, inventories, and past invoices"
    ]
  },
  {
    id: "phase-7",
    numberLabel: "07",
    title: "Launch, Training & Growth",
    subtitle: "Handover, Security Scans, & Performance Optimizations",
    goal: "Execute comprehensive security tests, perform client operations training, and secure project deployment.",
    deliverables: [
      "Comprehensive end-to-end QA check and multi-browser viewport assessment",
      "Penetration scan and database query execution security audit",
      "Interactive training sessions for internal content managers",
      "Detailed admin training guidebooks explaining CMS updating methods",
      "Integrated operations metrics suite charting system latency & search behavior",
      "Strategic quarterly support strategy, SLA contract, and system expansion blueprint"
    ]
  }
];

export const WHY_PXLART_CAPABILITIES = [
  { title: "Cinematic Web Design", desc: "Making digital products feel like premium events by utilizing bold display type and rich spatial depth." },
  { title: "High-End UI Direction", desc: "Meticulous focus on custom-tailored line grids, monochrome structures, and responsive micro-states." },
  { title: "Product Catalog Architecture", desc: "Establishing structured, clean product data models that simplify manual administrative tasks." },
  { title: "B2B Experience Design", desc: "Creating operational sales portals where utility and ordering speed are highly prioritized over flair." },
  { title: "Visual & Motion Choreography", desc: "Using advanced scroll runtimes (GSAP) to narrate mechanical precision and guide user focus." },
  { title: "Multilingual UX Thinking", desc: "Designing multilingual layouts natively—especially right-to-left Arab and dense Cyrillic layers." },
  { title: "Scalable Design Systems", desc: "We deploy standardized tokens and components that yield extremely fast future expansion." },
  { title: "Strategic Discovery Sprints", desc: "Uncovering and mitigating project risks, database structures, and requirements prior to writing layouts." }
];
