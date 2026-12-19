export const caseStudies = {
  erp: {
    role: 'Sole Product Architect & Full-Stack Engineer',
    timeline: '4-Week MVP · Iterative Production Rollout',
    status: 'In Production (2 Business Units)',
    clientContext: 'Multi-entity agribusiness & wholesale distribution operations',
    executiveSummary:
      'Designed and shipped a schema-isolated Multi-Tenant Business Management ERP consolidating procurement, QC lab gating, lot-wise inventory, sales dispatch, double-entry financials, Tally Prime XML exports, and 1-click WhatsApp invoice delivery onto a single PostgreSQL instance capable of running over local office Wi-Fi at ₹0/month cloud cost.',
    metrics: [
      {
        value: '2 Units',
        label: 'Isolated Tenants',
        note: 'Separate PostgreSQL schemas on one DB instance with zero cross-tenant bleed',
      },
      {
        value: '4 Roles',
        label: 'RBAC Controls',
        note: 'Scoped workflows for Admin, Godown Manager, Accountant, and Distributor',
      },
      {
        value: '₹0 / mo',
        label: 'Local Hosting Option',
        note: 'Runs over office Wi-Fi or low-cost VPS with 100% source code ownership',
      },
    ],
    businessContext: {
      paragraphs: [
        'Agribusiness and wholesale seed entities run tight seasonal cycles across two distinct operations: raw grain procurement and processing on one side, and GST-compliant wholesale distribution on the other. Previously, weighbridge arrivals, moisture checks, 8-day germination lab records, lot allocations, and distributor credit limits lived across fragmented Excel sheets, paper slips, and manual Tally vouchers.',
        'That fragmentation created daily operational risk. Because physical stock and booked distributor orders were tracked separately, sales teams risked overselling certified lots. Accountants had to re-key purchase and dispatch vouchers into Tally Prime at month-end, introducing reconciliation delays across ledgers, daybooks, and balance sheets.',
      ],
      costOfInaction: [
        'High risk of overselling certified lots or accidentally dispatching failed-QC inventory.',
        'Duplicate manual entry between warehouse logs, GST PDF invoices, and Tally Prime vouchers.',
        'Delayed visibility into distributor credit limits, receivables aging, and real-time lot profitability.',
        'Compliance exposure around statutory seed tag ranges and multi-entity data separation.',
      ],
    },
    stakeholderDiscovery: {
      interviewed: [
        'Business Owners / Directors needing live P&L, Balance Sheet, receivables aging, and separate legal entity books.',
        'Accountants relying on Tally Prime for statutory filing and resistant to disruptive accounting migrations.',
        'Godown / Warehouse Managers handling high-volume seasonal weighbridge arrivals, bag counts, and vehicle dispatches.',
        'Lab Technicians running Day 0, Day 4, and Day 8 germination and physical purity tests.',
      ],
      keyDecisions: [
        {
          decision: 'Integrate with Tally Prime via XML instead of replacing Tally',
          why: 'Chartered accountants and auditors already live inside Tally Prime. Exporting canonical XML vouchers eliminated double data entry without triggering adoption resistance.',
          rejected: 'Forcing accountants off Tally into a closed custom statutory filing module.',
        },
        {
          decision: 'Session-driven multi-tenancy over subdomain DNS',
          why: 'Offices running on local LAN/Wi-Fi cannot manage wildcard subdomains cleanly. Switching PostgreSQL schemas via server-verified session state kept deployment to a single port and host.',
          rejected: 'Host-header subdomain tenancy (prone to DNS friction on local networks and spoofing risk).',
        },
        {
          decision: 'Hard QC & Moisture gates in the backend state machine',
          why: 'Wet seed (above 14% Paddy / 12% Wheat) or uncertified lots cannot legally or safely ship. Enforcing rejection and gating rules in code prevented costly human errors during peak dispatch hours.',
          rejected: 'Soft UI warnings that staff could bypass under seasonal pressure.',
        },
      ],
    },
    architecture: {
      overview:
        'A monolithic, modular Django application backed by PostgreSQL schema-per-tenant isolation (`django-tenants`). Server-side middleware resets the search path to `public` before reading sessions, binds the authenticated company schema, and enforces role-based route permissions before any operational query executes.',
      workflow: [
        {
          step: '01',
          title: 'Procurement & Moisture Gate',
          detail:
            'Pre-season contracts and weighbridge inward entries log gross/tare/net weight and moisture. Excess moisture auto-flags entries as REJECTED with a printed advisory.',
        },
        {
          step: '02',
          title: 'Processing & 8-Day QC Lab',
          detail:
            'Accepted lots enter MasterLot tracking with wastage calculation and Day 0 / Day 4 / Day 8 germination checks. Lots only unlock to PACKED after meeting purity and germination gates.',
        },
        {
          step: '03',
          title: 'Virtual Stock & Logistics',
          detail:
            'B2B booked orders reserve virtual stock (`available_stock_kg`) to prevent overselling. Dispatches auto-advance orders, track vehicle/driver details, and generate Gate Passes.',
        },
        {
          step: '04',
          title: 'Double-Entry Books & Tally XML',
          detail:
            'Signal-driven ledgers maintain real-time Entity balances, Trading/P&L, Balance Sheet, Day Book, Cheque Register, and canonical Tally Prime XML envelopes.',
        },
        {
          step: '05',
          title: 'PDF & WhatsApp Dispatch',
          detail:
            'Background daemon threads render in-memory GST tax invoices and weighbridge slips (`xhtml2pdf` / ReportLab), upload them to Meta WhatsApp Cloud API, and log status in an outbox.',
        },
      ],
      techChoices: [
        {
          choice: 'PostgreSQL + django-tenants',
          rationale:
            'Physical schema isolation delivers bank-grade separation between sister entities at single-database cost—far cheaper and simpler to back up than separate VPS instances.',
        },
        {
          choice: 'PostgreSQL Advisory Locks + Decimal Math',
          rationale:
            'Five sequential ID generators use `pg_advisory_xact_lock` alongside row-level `select_for_update()` and strict `Decimal` arithmetic to eliminate race conditions and rounding drift.',
        },
        {
          choice: 'ReportLab / xhtml2pdf + OpenPyXL',
          rationale:
            'Generates statutory GST invoices, gate passes, and full Excel backups locally with zero third-party SaaS document rendering fees.',
        },
      ],
    },
    constraints: [
      {
        title: 'Stale Tenant Context & Session Bleed',
        problem:
          'Standard `django-tenants` middleware expects subdomain routing and can leak stale schema state into session reads across concurrent requests.',
        resolution:
          'Authored a strict three-stage middleware pipeline (`ResetSchemaMiddleware`, `SessionSaveToPublicMiddleware`, `SessionTenantMiddleware`) guaranteeing sessions live exclusively in `public` while business queries run inside the verified tenant schema.',
      },
      {
        title: 'Editing or Deleting Historical Dispatches Without Corrupting Stock',
        problem:
          'Deleting a dispatch or line item manually in spreadsheets breaks lot balances, statutory tag ranges, and party ledgers.',
        resolution:
          'Moved core inventory and balance synchronization into `core/signals.py` inside atomic transactions, including automatic `SOLD → PACKED` lot reversion and multi-variety dispatch caps.',
      },
      {
        title: 'Offline / Zero-Fee Office Deployment',
        problem:
          'Rural and semi-urban offices often distrust cloud lock-in or want zero recurring hosting overhead for internal accounting data.',
        resolution:
          'Kept all PDF rendering, charting, and backups self-contained so the exact same codebase runs either on an office PC over Wi-Fi (`₹0/month`) or on a lightweight VPS.',
      },
    ],
    outcomes: {
      summary:
        'Delivered a production-grade internal ERP unifying operations, compliance, and accounting across two isolated business units while meeting accountants inside their existing Tally Prime workflow.',
      comparison: [
        {
          dimension: 'Multi-entity separation',
          before: 'Separate Excel files with manual consolidation',
          after: 'Schema-isolated PostgreSQL tenants on 1 DB instance',
        },
        {
          dimension: 'Quality & stock control',
          before: 'Manual lot sheets; overselling and QC errors possible',
          after: 'Hard moisture/QC gates + virtual stock locking (`available_stock_kg`)',
        },
        {
          dimension: 'Accounting & invoicing',
          before: 'Re-typing vouchers into Tally; manual PDF sends',
          after: 'Live P&L/Balance Sheet + Tally XML export + 1-click WhatsApp PDF',
        },
        {
          dimension: 'Recurring software cost',
          before: 'Per-seat SaaS fees or unscalable spreadsheets',
          after: '100% code ownership; optional ₹0/month office Wi-Fi hosting',
        },
      ],
      learnings: [
        'Enterprise adoption rarely fails on features—it fails when software forces experienced operators to abandon trusted tools like Tally Prime.',
        'Translating regulatory and physical constraints (moisture limits, germination windows, statutory tags) into database invariants beats writing long SOP manuals.',
        'Observing repeatable dispatch and stock-lookup patterns during this ERP build directly sparked the spin-out WhatsApp B2B Order Tool.',
      ],
      scaleNext:
        'At 10× tenant scale, I would introduce a dedicated Celery + Redis worker queue for WhatsApp PDF rendering and XML exports, add read replicas for heavy analytical statements, automate encrypted off-site PostgreSQL snapshots to S3-compatible storage, and expose a self-serve distributor portal.',
    },
  },

  'corporate-cms': {
    role: 'Full-Stack Developer & Solution Designer',
    timeline: '2–3 Weeks · Pre-Launch Handover Ready',
    status: 'Live Launch Pending (Parkh Seeds)',
    clientContext: 'Parkh Seeds — corporate web presence, product catalogue & lead pipeline',
    executiveSummary:
      'Built a decoupled full-stack corporate website, custom Admin CMS, and internal Enquiry CRM for Parkh Seeds so non-technical staff can publish seed varieties, update live site copy, schedule lead follow-ups, and export CSV reports without developer tickets or per-seat CRM fees.',
    metrics: [
      {
        value: '0 Tickets',
        label: 'Routine Copy Edits',
        note: 'Non-technical staff update products, headlines, stats, and media directly',
      },
      {
        value: '4-Stage',
        label: 'Built-In Lead CRM',
        note: 'New, Pending, Follow-up, and Archived statuses with due-call alerts',
      },
      {
        value: 'Zero SaaS',
        label: 'Per-Seat Fee Model',
        note: 'Split Netlify + Node.js/MySQL hosting with full repository ownership',
      },
    ],
    businessContext: {
      paragraphs: [
        'Parkh Seeds needed more than a brochure website. Static HTML sites force growing B2B companies into a slow bottleneck: every new crop variety, brochure image, or seasonal stat update waits on a developer. Meanwhile, dealer and farmer enquiries arriving via contact forms vanish inside shared email inboxes with no ownership or follow-up discipline.',
        'For an agricultural brand selling across India, slow product updates and dropped distributor enquiries directly erode trust and seasonal revenue. Leadership needed a clean, credible brand presence paired with an ultra-simple back office staff could operate immediately.',
      ],
      costOfInaction: [
        'Ongoing developer dependency and lag time for routine catalogue and homepage copy updates.',
        'Untracked dealer enquiries sitting in inbox threads with no follow-up reminders or accountability.',
        'Manual spreadsheet copying to assemble seasonal lead lists for the sales team.',
        'Recurring per-user SaaS charges if bolted onto an oversized enterprise CRM.',
      ],
    },
    stakeholderDiscovery: {
      interviewed: [
        'Business Leadership wanting a premium brand identity and full editorial control over featured products, founder quotes, and company metrics.',
        'Office / Sales Staff needing a zero-training dashboard to log notes, schedule callbacks, and export date-filtered enquiry lists.',
      ],
      keyDecisions: [
        {
          decision: 'Purpose-built Admin CMS + Lead CRM in one lightweight panel',
          why: 'Bundling product catalogue CRUD, live site config, and enquiry follow-ups into one clean interface kept onboarding under 15 minutes and removed per-seat SaaS costs.',
          rejected: 'WordPress + bloated plugins (higher maintenance/attack surface) or HubSpot/Zoho add-ons (unnecessary recurring fees and complexity for a lean team).',
        },
        {
          decision: 'Decoupled static frontend (Netlify) + REST API (Node.js/MySQL)',
          why: 'Separating the fast global CDN storefront from the API layer kept page loads snappy across mobile networks while isolating admin routes and database credentials.',
          rejected: 'Monolithic server-rendered template hosting with heavier baseline infrastructure cost.',
        },
        {
          decision: 'Structured follow-up alerts with unique traceable lead IDs',
          why: 'Assigning `ddmmyyXX` IDs and coupling "Next Call" dates with browser alerts and email notifications ensured no warm dealer lead slipped through the cracks.',
          rejected: 'Email-only contact forms that offer no status tracking or archival trail.',
        },
      ],
    },
    architecture: {
      overview:
        'A decoupled architecture: a fast, mobile-first HTML5/CSS3/ES6 storefront served over Netlify CDN consumes public JSON endpoints from an Express.js REST API backed by a connection-pooled MySQL (`mysql2`) database with prepared statements and transactional email alerts.',
      workflow: [
        {
          step: '01',
          title: 'Public Storefront & Dynamic Config',
          detail:
            'Home, Products, About, and Contact pages dynamically hydrate featured varieties, category filters, headlines, and founder quotes from live API config.',
        },
        {
          step: '02',
          title: 'Protected Lead Capture',
          detail:
            'Enquiry submissions pass backend validation and rate limiting, receive a unique `ddmmyyXX` ID, persist to MySQL, and trigger instant SendGrid / Nodemailer alerts.',
        },
        {
          step: '03',
          title: 'Authenticated Admin CMS',
          detail:
            'JWT-authenticated staff manage seed variety CRUD, technical specs, featured toggles, image uploads, and styled homepage copy without touching code.',
        },
        {
          step: '04',
          title: 'Enquiry CRM & Reporting',
          detail:
            'Staff track leads across New/Pending, Follow-up (scheduled call date + internal notes + alerts), and Called/Archived states, with date-range CSV exports.',
        },
      ],
      techChoices: [
        {
          choice: 'Node.js / Express 5 + MySQL (`mysql2`)',
          rationale:
            'Provides low-latency connection pooling, prepared statements to prevent SQL injection, and self-configuring schema initialization on startup.',
        },
        {
          choice: 'JWT + bcrypt + express-rate-limit',
          rationale:
            'Protects the admin portal and public enquiry endpoint against brute-force logins, credential stuffing, and spam floods without adding external auth costs.',
        },
        {
          choice: 'SendGrid / Nodemailer Dual Alerting',
          rationale:
            'Gives stakeholders immediate email visibility on incoming enquiries while preserving the full record inside the searchable CRM.',
        },
      ],
    },
    constraints: [
      {
        title: 'Security Hardening for a Public-Facing Admin Portal',
        problem:
          'Custom admin panels exposed on the public web quickly attract spam bots, credential guessing, and XSS injection attempts via enquiry inputs.',
        resolution:
          'Enforced bcrypt password hashing, signed JWT sessions, route-level rate limiting on login and enquiry forms, strict backend validation, and XSS-safe output escaping.',
      },
      {
        title: 'Zero-Friction Editing Without Breaking Brand Design',
        problem:
          'Giving non-technical editors full HTML access often breaks typography, spacing, and mobile layouts.',
        resolution:
          'Scoped editing strictly to structured fields (headlines, stats, product specs, featured toggles, and safe `<em>` gold-italic emphasis) so every update automatically preserves the visual system.',
      },
    ],
    outcomes: {
      summary:
        'Transformed a static brochure requirement into an autonomous B2B digital storefront and internal lead pipeline—handing operational control to staff while keeping running costs lean and security disciplined.',
      comparison: [
        {
          dimension: 'Catalogue & copy updates',
          before: 'Developer edits + redeploys for every change',
          after: 'Self-serve Admin CMS with live config sync & media uploads',
        },
        {
          dimension: 'Enquiry handling',
          before: 'Scattered email threads with no follow-up trail',
          after: 'Structured CRM (`ddmmyyXX` IDs, statuses, notes, call alerts, CSV)',
        },
        {
          dimension: 'Infrastructure & lock-in',
          before: 'Expensive plugin stacks or per-seat SaaS CRMs',
          after: 'Clean split Netlify + Express/MySQL stack with 100% ownership',
        },
      ],
      learnings: [
        'For SMB clients, eliminating developer dependency on day-to-day updates creates far more visible ROI than flashy frontend animations.',
        'Building guardrails around what editors can change (structured inputs instead of freeform page builders) keeps both usability and design integrity high.',
        'Separating lead capture from email delivery guarantees zero lost enquiries even if an external SMTP provider hiccups.',
      ],
      scaleNext:
        'At 10× traffic and multi-regional growth, I would migrate uploaded images from local/encoded payloads to S3 or Cloudinary CDN, add role-based sales-rep lead assignment with WhatsApp Cloud API follow-up triggers, and wire full SEO analytics/conversion attribution.',
    },
  },

  'whatsapp-b2b': {
    role: 'Product Founder, Researcher & Full-Stack Engineer',
    timeline: 'Product Spin-Out · Evolved from ERP Deployments',
    status: 'Pilot Open (Accepting Early Wholesalers)',
    clientContext: 'Product spin-out for Indian B2B wholesalers & regional distributors',
    executiveSummary:
      'Spun out reusable WhatsApp Cloud API and webhook patterns from custom ERP deployments into a standalone B2B ordering and inventory tool—allowing retailers to place stock-checked orders directly on WhatsApp into a structured back-office queue without installing another app.',
    metrics: [
      {
        value: 'Pilot Open',
        label: 'Live Walkthrough Ready',
        note: 'Built on proven ERP webhook logic; open for founding wholesale distributors',
      },
      {
        value: '0 Apps',
        label: 'Retailer Installs Needed',
        note: '100% native WhatsApp ordering—meets buyers where they already work',
      },
      {
        value: 'Real-Time',
        label: 'Stock-Checked Queue',
        note: 'Webhook-driven capture syncs directly into back-office inventory & dispatch',
      },
    ],
    businessContext: {
      paragraphs: [
        'While building and demonstrating custom ERP workflows across agricultural and wholesale businesses, a clear horizontal pattern emerged: small and mid-sized distributors still receive most daily orders as unstructured phone calls, voice notes, and ad-hoc WhatsApp texts.',
        'Staff transcribe those messages manually onto paper or Excel, call the warehouse back to check stock, and text confirmations hours later—introducing missed quantities, misquoted items, and fulfillment delays. Yet existing B2B SaaS ordering portals repeatedly struggle with retailer adoption.',
      ],
      costOfInaction: [
        'Hours of daily staff time spent decoding informal calls and chat messages into dispatch sheets.',
        'Frequent stockouts and order callbacks when reps promise quantities that are already reserved.',
        'Low ROI on off-the-shelf B2B ordering apps that retailers download once and abandon.',
      ],
    },
    stakeholderDiscovery: {
      interviewed: [
        'Regional wholesale distributors evaluating digital ordering during direct outreach and live product demos.',
        'Back-office operators balancing phone order-taking alongside warehouse dispatch.',
      ],
      keyDecisions: [
        {
          decision: 'Build WhatsApp-native ordering instead of a standalone mobile app',
          why: 'Distributor interviews revealed why Indian retailers reject dedicated ordering apps: storage limits, login fatigue, extra steps during peak counter hours, and fragmented vendor apps. WhatsApp already has near-100% daily habit share.',
          rejected: 'Launching a white-label iOS/Android buyer app or forcing retailers onto a web portal.',
        },
        {
          decision: 'Spin out a narrow, standalone wedge product rather than bundling a full ERP',
          why: 'Most wholesalers do not want a 6-module ERP migration on day one. Starting with order capture + live stock lookup creates immediate, visible pain relief and lowers sales friction.',
          rejected: 'Selling a heavy full-stack ERP to every distributor who only needed order digitization.',
        },
        {
          decision: 'Structured webhook queue synced to a simple dispatch panel',
          why: 'Keeps the wholesaler’s back-office view focused strictly on confirming quantities, reserving stock, and queuing dispatch—minimizing staff training.',
          rejected: 'Free-form AI-only chat parsing with unpredictable SKU hallucinations before building deterministic catalog guardrails.',
        },
      ],
    },
    architecture: {
      overview:
        'A focused Django + PostgreSQL service receiving official Meta WhatsApp Cloud API REST webhooks, validating SKU quantities against live inventory, and routing confirmed orders into a clean operational dispatch queue.',
      workflow: [
        {
          step: '01',
          title: 'Retailer Initiates on WhatsApp',
          detail:
            'Authorized retailers send structured order selections right inside their existing WhatsApp thread—no app install, password, or browser login required.',
        },
        {
          step: '02',
          title: 'Webhook Intake & Parsing',
          detail:
            'Official WhatsApp Cloud API webhooks hit Django REST endpoints, mapping sender phone numbers to verified dealer accounts and parsing requested SKUs.',
        },
        {
          step: '03',
          title: 'Live Stock Validation',
          detail:
            'PostgreSQL verifies available inventory before reservation, replying instantly on WhatsApp when items are confirmed, low-stock, or out of stock.',
        },
        {
          step: '04',
          title: 'Back-Office Dispatch Queue',
          detail:
            'Accepted orders land in a clean dispatcher dashboard ready for packing, invoice generation, and downstream ERP or Tally handoff.',
        },
      ],
      techChoices: [
        {
          choice: 'Reusing Proven Django + WhatsApp Cloud API Core',
          rationale:
            'Re-leveraged production webhook, delivery-logging, and PDF dispatch code already battle-tested in the Multi-Tenant ERP—accelerating MVP build speed drastically.',
        },
        {
          choice: 'Official Meta Cloud API (vs. Unofficial Scrapers)',
          rationale:
            'Eliminates account-ban risk for wholesalers whose WhatsApp number is their primary commercial lifeline.',
        },
      ],
    },
    constraints: [
      {
        title: 'WhatsApp 24-Hour Messaging Window & Compliance',
        problem:
          'Meta enforces strict template approval and session-window rules, blocking arbitrary outbound notifications outside active customer threads.',
        resolution:
          'Designed inbound-triggered interactive flows within the 24-hour customer service window and structured outbound status alerts around compliant templates.',
      },
      {
        title: 'Balancing Simplicity With Real-World Credit & Pricing Rules',
        problem:
          'Wholesalers often quote negotiated dealer pricing and informal credit terms that complicate rigid checkout flows.',
        resolution:
          'Separated order capture from payment settlement in the pilot—locking SKUs and quantities fast while letting back-office staff approve final dispatch terms.',
      },
    ],
    outcomes: {
      summary:
        'Demonstrates how custom consulting engagements can surface repeatable SaaS products: turned a single-client ERP integration module into a focused, demo-ready pilot product open to wholesale distributors.',
      comparison: [
        {
          dimension: 'Retailer onboarding',
          before: 'App download, account signup, password reset friction',
          after: 'Zero installs — orders start in existing WhatsApp chat',
        },
        {
          dimension: 'Order capture',
          before: 'Phone calls, voice notes, and re-typed paper slips',
          after: 'Structured REST webhook queue with instant stock check',
        },
        {
          dimension: 'Go-to-market wedge',
          before: 'Heavy multi-month ERP replacement sale',
          after: 'Fast pilot addressing one acute daily bottleneck',
        },
      ],
      learnings: [
        'Product discovery happens fastest inside real implementation work—the best SaaS ideas are workflows you already built twice manually.',
        'Distribution beats feature breadth in traditional B2B markets: meeting retailers inside WhatsApp removes the #1 adoption killer.',
        'Early pilots should validate daily repeat usage and willingness to pay with real buyers before building billing or heavy enterprise admin layers.',
      ],
      scaleNext:
        'At 10× scale, I would add multi-tenant self-serve SKU sheet imports, multilingual voice-note-to-cart transcription with explicit buyer confirmation, dealer-tier pricing/credit limit enforcement, and 1-click Tally Prime / ERP sync as a paid expansion tier.',
    },
  },

  'litter-detection': {
    role: 'Computer Vision Research Student (CSIE Exchange)',
    timeline: 'Feb – Jun 2026 · National Chung Cheng University, Taiwan',
    status: 'Faculty-Supervised Research Completed',
    clientContext: 'Smart-city environmental monitoring under Dr. Pao-Ann Hsiung (CCU Taiwan)',
    executiveSummary:
      'Completed international computer vision R&D during a semester exchange at National Chung Cheng University (Taiwan), curating ~105GB of raw municipal street footage into a fine-tuned YOLOv8 detector (65% accuracy), orchestrating ~60 concurrent government RTSP feeds via MediaMTX, and debugging a local Ollama Qwen3-VL 8B Vision-Language Model for contextual incident reasoning.',
    metrics: [
      {
        value: '~105 GB',
        label: 'Raw Footage Curated',
        note: 'Noisy real-world municipal street video cleaned and annotated into training data',
      },
      {
        value: '~60 Feeds',
        label: 'Live RTSP Streams',
        note: 'Concurrent government camera feeds ingested & distributed via MediaMTX',
      },
      {
        value: '65% Acc.',
        label: 'Fine-Tuned YOLOv8',
        note: 'Baseline detector paired with local Qwen3-VL 8B for secondary visual verification',
      },
    ],
    businessContext: {
      paragraphs: [
        'Municipal agencies operate dozens of public street CCTV cameras to deter illegal dumping and keep public spaces clean, yet human operators cannot reliably monitor ~60 live video feeds around the clock. Illegal littering happens in brief, unpredictable bursts across varied lighting, weather, and camera angles.',
        'Cloud-hosted video analytics APIs become cost-prohibitive and raise public-privacy concerns when streaming continuous municipal footage off-premises. The lab’s objective was to prototype a scalable, locally orchestrated detection pipeline combining fast object detection with Vision-Language Model (VLM) reasoning.',
      ],
      costOfInaction: [
        'Manual review of dozens of passive CCTV feeds misses fleeting illegal dumping events.',
        'Sending continuous government video to third-party cloud APIs introduces recurring bandwidth, compute, and privacy costs.',
        'Pure single-frame detectors trigger high false-alarm noise without contextual reasoning.',
      ],
    },
    stakeholderDiscovery: {
      interviewed: [
        'Faculty Advisor Dr. Pao-Ann Hsiung defining research scope, evaluation milestones, and real-world deployment realism across municipal infrastructure.',
        'Lab peers collaborating on multi-stream infrastructure, dataset curation standards, and local GPU resource budgets.',
      ],
      keyDecisions: [
        {
          decision: 'Two-stage hybrid pipeline: YOLOv8 detector + local VLM (Qwen3-VL 8B)',
          why: 'Lightweight YOLOv8 filters continuous streams rapidly across ~60 feeds, reserving expensive VLM semantic reasoning only for candidate frames—cutting compute drastically while reducing false positives.',
          rejected: 'Running a heavy Vision-Language Model continuously across every frame of every live stream (infeasible latency and VRAM footprint).',
        },
        {
          decision: 'Centralized RTSP proxying via MediaMTX',
          why: 'Direct parallel pulls from government RTSP endpoints overwhelm upstream cameras and destabilize streams. MediaMTX decoupled stream ingestion from downstream consumers.',
          rejected: 'Each OpenCV script opening independent duplicate RTSP connections to municipal cameras.',
        },
        {
          decision: '100% local Ollama inference over cloud VLM APIs',
          why: 'Kept sensitive public street video strictly on lab infrastructure with zero per-token API spend during high-volume experimentation.',
          rejected: 'Proprietary cloud vision APIs with recurring cost and data-residency constraints.',
        },
      ],
    },
    architecture: {
      overview:
        'A multi-stage, on-premise real-time video pipeline: MediaMTX ingests and republishes ~60 government RTSP streams, OpenCV/YOLOv8 performs frame-level object detection trained on curated municipal datasets, and candidate events pass to a locally hosted Ollama Qwen3-VL 8B model for semantic verification.',
      workflow: [
        {
          step: '01',
          title: 'Dataset Curation (~105GB Raw)',
          detail:
            'Filtered noisy real-world municipal street video, removed unusable/redundant frames, and annotated custom littering classes to mirror actual camera viewpoints.',
        },
        {
          step: '02',
          title: 'YOLOv8 Fine-Tuning',
          detail:
            'Trained and evaluated custom YOLOv8 weights on real-world street geometry, reaching 65% detection accuracy across challenging outdoor scenes.',
        },
        {
          step: '03',
          title: 'MediaMTX Stream Orchestration',
          detail:
            'Ingested and fanned out ~60 concurrent government RTSP camera feeds reliably, isolating stream reconnect logic from ML inference workers.',
        },
        {
          step: '04',
          title: 'Local Qwen3-VL 8B Reasoning',
          detail:
            'Ran local VLM inference via Ollama to interpret candidate scenes contextually—distinguishing genuine littering behavior from harmless street clutter.',
        },
      ],
      techChoices: [
        {
          choice: 'MediaMTX',
          rationale:
            'Lightweight, reliable RTSP/WebRTC server capable of multiplexing ~60 concurrent live streams without dragging down Python inference loops.',
        },
        {
          choice: 'Ollama + Qwen3-VL 8B',
          rationale:
            'Enables open-weight multimodal reasoning entirely on-premise with controllable model templates, versioning, and zero external API dependency.',
        },
        {
          choice: 'YOLOv8 + OpenCV',
          rationale:
            'Battle-tested speed-to-accuracy balance suitable for high-throughput multi-stream frame sampling.',
        },
      ],
    },
    constraints: [
      {
        title: 'Debugging Local VLM Loading Failures in Ollama',
        problem:
          'When deploying Qwen3-VL 8B locally inside Ollama, model initialization repeatedly failed—blocking the second-stage reasoning pipeline.',
        resolution:
          'Performed root-cause investigation inside Ollama’s model configuration and discovered missing Modelfile renderer and parser directives. Authored the corrected template definitions, restoring reliable local multimodal inference.',
      },
      {
        title: 'Extreme Noise & Class Imbalance in ~105GB of Municipal Video',
        problem:
          'Real-world street cameras have shadows, parked vehicles, shifting light, occlusion, and long hours where nothing happens—making naive annotation slow and accuracy brittle.',
        resolution:
          'Focused annotation effort on diverse hard negatives and representative camera angles rather than blind volume, establishing a clean 65% fine-tuned baseline ready for iterative active learning.',
      },
    ],
    outcomes: {
      summary:
        'Delivered an end-to-end, privacy-preserving smart-city research prototype capable of handling ~60 live RTSP streams on-premise—while strengthening cross-cultural engineering collaboration in Taiwan.',
      comparison: [
        {
          dimension: 'Monitoring model',
          before: 'Passive human viewing across ~60 camera feeds',
          after: 'Automated MediaMTX + YOLOv8 + local VLM screening pipeline',
        },
        {
          dimension: 'Data privacy & API cost',
          before: 'Cloud VLMs incur continuous cost & off-prem exposure',
          after: '100% local Ollama inference inside lab infrastructure',
        },
        {
          dimension: 'VLM reliability',
          before: 'Blocked by Ollama model-loading failures',
          after: 'Root-caused missing Modelfile renderer/parser directives',
        },
      ],
      learnings: [
        'In applied AI systems, 80% of real engineering value sits in data curation, stream orchestration, and infrastructure debugging—not tweaking model hyperparameters.',
        'Working across languages and academic cultures at CCU Taiwan sharpened how I structure technical ambiguity into weekly milestones and clear written updates.',
        'Pairing a fast specialist detector with a slower generalist VLM is the blueprint for practical, affordable video AI across civic and enterprise environments.',
      ],
      scaleNext:
        'At city-wide 10× scale (600+ feeds), I would deploy DeepStream or TensorRT-quantized YOLOv8 batching on GPU nodes, introduce motion-gated frame sampling so idle streets consume near-zero compute, add an active-learning feedback loop from operator corrections to push accuracy past 85%, and build a structured GIS incident dashboard.',
    },
  },

  'smart-cctv': {
    role: 'Sole Creator & Systems Engineer',
    timeline: 'Personal Production Build · Open Source on GitHub',
    status: 'Running Locally (6 Cameras)',
    clientContext: 'Home & SMB physical security on standard consumer hardware',
    executiveSummary:
      'Built a zero-subscription local AI CCTV dashboard (`github.com/puravkamboj/smartcctv`) that upgrades an off-the-shelf 6-channel Hikvision DVR into an intelligent zone-based security system with YOLOv8n + ByteTrack tracking, Shapely polygon logic, DVR playback search, and instant Telegram snapshot alerts—running 100% locally on an i5-13500H laptop at $0/month cloud NVR cost.',
    metrics: [
      {
        value: '$0 / mo',
        label: 'Cloud NVR Fees',
        note: 'Replaces recurring per-camera SaaS subscriptions with 100% local inference',
      },
      {
        value: '6 Feeds',
        label: 'Live Camera Grid',
        note: 'Concurrent Hikvision DVR RTSP streams on i5-13500H, 16GB RAM hardware',
      },
      {
        value: '100% Local',
        label: 'Private Data Footprint',
        note: 'Annotated intrusion alerts sent directly via Telegram Bot API',
      },
    ],
    businessContext: {
      paragraphs: [
        'Standard Hikvision DVRs installed across Indian homes, warehouses, and retail shops excel at passive recording—you can inspect footage *after* an incident—but their built-in motion detection is notoriously noisy. Trees, shadows, rain reflections, pigeons, and passing vehicles generate hundreds of useless pings until owners mute alerts completely.',
        'Modern cloud AI cameras solve detection better, yet lock users into expensive hardware upgrades and recurring monthly per-camera subscriptions while uploading private premises video to third-party servers.',
      ],
      costOfInaction: [
        'Alert fatigue causes owners to disable notifications, turning security cameras back into passive hindsight recorders.',
        'Cloud NVR plans compound recurring operating expense across every camera channel year after year.',
        'Replacing working DVR hardware wastes sunk capital when software intelligence can sit right alongside it.',
      ],
    },
    stakeholderDiscovery: {
      interviewed: [
        'Real-world household and small-premises users frustrated by false motion alerts during rain, night IR glare, and routine daytime activity.',
        'Iterative field testing against live outdoor camera feeds across day, night, monsoon, and driveway scenarios.',
      ],
      keyDecisions: [
        {
          decision: 'Software overlay on existing Hikvision DVR RTSP streams',
          why: 'Reuses already-installed cameras and cabling while delivering custom polygon zoning and mobile alerts at zero recurring software cost.',
          rejected: 'Ripping and replacing existing CCTV hardware with proprietary cloud-locked smart cameras.',
        },
        {
          decision: 'Deterministic geometric filtering (ByteTrack + Shapely) over cloud VLM calls',
          why: 'Polygon zones, hysteresis, dwell timers, and cross-camera corroboration run in microseconds on a standard CPU—slashing false positives without paid APIs or dedicated GPUs.',
          rejected: 'Calling expensive cloud vision APIs on every motion trigger (slow, brittle offline, recurring per-alert fees).',
        },
        {
          decision: 'Telegram Bot API for mobile alerting',
          why: 'Zero mobile app maintenance, instant annotated photo delivery, works smoothly on Android and iOS, and supports silent/urgent notification patterns.',
          rejected: 'Building and maintaining a native push-notification mobile app for a lean local tool.',
        },
      ],
    },
    architecture: {
      overview:
        'A lightweight FastAPI backend pulls 6 concurrent RTSP channels from the local Hikvision DVR, runs `YOLOv8n + ByteTrack` multi-object tracking, evaluates detections against user-drawn Shapely polygon zones with temporal smoothing, serves a live browser dashboard with DVR playback search, and dispatches annotated Telegram alerts.',
      workflow: [
        {
          step: '01',
          title: 'Multi-Channel RTSP Ingestion',
          detail:
            'OpenCV workers stream 6 live Hikvision DVR channels reliably on a single consumer Intel i5-13500H / 16GB RAM machine with zero cloud relay.',
        },
        {
          step: '02',
          title: 'YOLOv8n + ByteTrack Tracking',
          detail:
            'Assigns persistent track IDs to people and vehicles across frames, separating genuine sustained movement from single-frame noise.',
        },
        {
          step: '03',
          title: 'Shapely Polygon & Temporal Engine',
          detail:
            'Applies custom interactive polygon zones with hysteresis, alert cooldowns, vehicle dwell (“parked”) detection, loitering thresholds, and cross-camera corroboration.',
        },
        {
          step: '04',
          title: 'Web Dashboard & Telegram Dispatch',
          detail:
            'Renders a live 6-camera grid, drag-to-edit zone UI, searchable snapshot event log, and DVR playback—while firing instant annotated Telegram snapshots.',
        },
      ],
      techChoices: [
        {
          choice: 'FastAPI + OpenCV + Browser UI',
          rationale:
            'Delivers low-overhead streaming endpoints and a responsive interactive zone editor accessible from any laptop or phone on the LAN.',
        },
        {
          choice: 'YOLOv8n + ByteTrack',
          rationale:
            'Compact nano model hits real-time multi-camera throughput on consumer CPU hardware without needing a discrete datacenter GPU.',
        },
        {
          choice: 'Shapely Computational Geometry',
          rationale:
            'Makes arbitrary polygon inclusion, boundary hysteresis, and dwell calculations exact, auditable, and zero-cloud.',
        },
      ],
    },
    constraints: [
      {
        title: 'Taming Real-World Outdoor False Positives',
        problem:
          'Pigeons crossing the lens, rain droplets under IR illumination, and swaying laundry triggered constant bogus alerts in early naive tests.',
        resolution:
          'Combined ByteTrack persistent ID tracking with object-size filtering, zone hysteresis (preventing boundary flicker), cooldown windows, and cross-camera corroboration—turning noisy streams into actionable alerts.',
      },
      {
        title: 'Six Concurrent Streams on Consumer Hardware',
        problem:
          'Running continuous detection on 6 feeds on an i5-13500H / 16GB RAM machine risked CPU saturation and UI lag.',
        resolution:
          'Used the lightweight `YOLOv8n` checkpoint, tuned stream decode/inference pacing, and decoupled dashboard serving inside FastAPI so live viewing and DVR playback stayed responsive.',
      },
    ],
    outcomes: {
      summary:
        'Proven open-source reference build showing how thoughtful geometry, temporal logic, and hardware reuse beat recurring cloud subscriptions for everyday SMB and home security.',
      comparison: [
        {
          dimension: 'Monthly software cost',
          before: 'Recurring per-camera cloud NVR subscriptions',
          after: '$0/month — 100% local execution on existing PC/laptop',
        },
        {
          dimension: 'Alert quality',
          before: 'Noisy pixel-motion pings (rain, birds, shadows, laundry)',
          after: 'ByteTrack + Shapely polygon zones, dwell & cross-camera checks',
        },
        {
          dimension: 'Privacy & hardware reuse',
          before: 'Cloud video upload or replacing working DVR cameras',
          after: 'Upgrades existing Hikvision DVR; video stays strictly local',
        },
      ],
      learnings: [
        'Solving false positives with simple geometric and temporal heuristics delivers more user trust than chasing marginal benchmark mAP gains.',
        'Productizing open-source builds around zero-recurring-cost hardware reuse resonates strongly with cost-sensitive Indian SMBs and homeowners.',
        'Direct feedback from the CCU Taiwan multi-stream research informed how I kept RTSP ingestion clean and predictable here.',
      ],
      scaleNext:
        'At 10× multi-site SMB scale (warehouses, yards, or retail chains), I would package this as an edge appliance image with ONNX/OpenVINO GPU acceleration, encrypted remote viewing via WireGuard, automated camera-offline health heartbeats, and per-shift alert routing.',
    },
  },
}
