export const coreProjects = [
  {
    slug: 'erp',
    category: 'Core B2B System',
    title: 'Multi-Tenant Business Management ERP',
    impact: { before: 'Excel & Manual Tally', after: '1-Click XML + WhatsApp Bills' },
    cardOutcome:
      'Procurement, lot tracking, GST billing, and double-entry ledgers running over office Wi-Fi or cloud.',
    outcome:
      'Replaces manual Excel & Tally entry across procurement, inventory, and GST billing—with role-based access over local Wi-Fi and 1-click WhatsApp invoice dispatch.',
    tech: ['Django', 'PostgreSQL', 'Tally XML + WhatsApp'],
    fullTech: [
      'Python 3.13',
      'Django',
      'django-tenants',
      'PostgreSQL',
      'psycopg2',
      'Bootstrap 5.3',
      'ReportLab',
      'OpenPyXL',
      'Tally XML',
      'WhatsApp Cloud API',
    ],
    highlights: [
      'Schema-level multi-tenancy (django-tenants + PostgreSQL) isolating multiple business units on a single database instance with zero data bleed.',
      'Custom Tally ERP / Tally Prime XML export engine auto-generating ledgers and vouchers with accurate group mapping.',
      'Automated GST PDF (ReportLab) and Excel (OpenPyXL) invoicing paired with 1-click WhatsApp Cloud API receipt dispatch and end-to-end workflow tests.',
    ],
    details: [
      'End-to-end procurement, stock/lot tracking, and sales dispatch with automated balance sheet, daybook, and P&L generation.',
      'Role-based views tailored for accountants, warehouse managers, and admins—accessible over local office Wi-Fi or cloud.',
    ],
    status: 'live',
    statusLabel: 'In production',
    mediaLabel: '60s Walkthrough',
    mediaType: 'erp',
    image: '/images/projects/erp/thumbnail.webp',
    youtubeId: 'qTiSP-RNQ7s',
    whatsappUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20to%20discuss%20something%20similar%20to%20the%20Multi-Tenant%20ERP",
    link: '#contact',
    linkLabel: 'Private repo — request access',
  },
  {
    slug: 'corporate-cms',
    category: 'Core B2B System',
    title: 'Corporate Website & Admin CMS',
    impact: { before: 'Static Pages & Inbox Chaos', after: 'Live CMS + Lead CRM' },
    cardOutcome:
      'Product catalogue CMS and internal lead pipeline managed directly by staff without code edits.',
    outcome:
      'Full-stack company site and custom lead CRM that lets non-technical staff manage products, page copy, and enquiries without touching code.',
    tech: ['Node.js', 'MySQL', 'Custom CRM'],
    fullTech: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Bcrypt',
      'SendGrid / Nodemailer',
    ],
    highlights: [
      'JWT admin authentication with bcrypt password hashing and brute-force login rate limiting.',
      'Express.js + MySQL backend using connection pooling and prepared statements for safe, low-latency queries.',
      'Built-in lead CRM supporting follow-up scheduling, internal notes, CSV export, and instant SendGrid/Nodemailer enquiry alerts.',
    ],
    details: [
      'Custom admin dashboard for catalog CRUD, live page-copy editing, and media uploads without developer intervention.',
      'Configured for split deployment across Netlify (frontend) and Render/Railway (API + MySQL).',
    ],
    status: 'pending',
    statusLabel: 'Live launch pending',
    mediaLabel: '70s Walkthrough',
    mediaType: 'cms',
    image: '/images/projects/corporate-cms/thumbnail.webp',
    youtubeId: 'gQaRcuzvs6U',
    whatsappUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20to%20discuss%20a%20Corporate%20Website%20%26%20Admin%20CMS",
    link: null,
    linkLabel: null,
  },
  {
    slug: 'whatsapp-b2b',
    category: 'Core B2B System',
    title: 'WhatsApp B2B Order & Inventory Tool',
    impact: { before: 'Phone & Paper Orders', after: 'Structured WhatsApp Queue' },
    cardOutcome:
      'Retailers place stock-checked orders in minutes directly on WhatsApp into a back-office queue.',
    outcome:
      'WhatsApp-native ordering and inventory tool for Indian B2B wholesalers.',
    outcomeHighlight:
      'Pilot onboarding open for wholesale distributors — request a live walkthrough.',
    tech: ['Django', 'WhatsApp Cloud API'],
    fullTech: [
      'Python',
      'Django',
      'PostgreSQL',
      'WhatsApp Cloud API',
      'REST Webhooks',
    ],
    highlights: [
      'Extends proven ERP + WhatsApp Cloud API dispatch logic into a standalone ordering workflow built specifically for wholesale distributors.',
      'Structured WhatsApp order capture and live stock lookup so retailers order in minutes without installing another app.',
      'Webhook-driven order queue syncing directly to a simple back-office inventory and dispatch panel.',
    ],
    details: [
      'Designed around real Indian wholesaler workflows validated through direct distributor outreach and live demos.',
    ],
    status: 'pilot',
    statusLabel: 'Pilot Open',
    mediaLabel: 'Live Pilot Demo',
    mediaType: 'whatsapp',
    demoUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20a%20demo%20of%20the%20WhatsApp%20B2B%20tool",
    whatsappUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20a%20demo%20of%20the%20WhatsApp%20B2B%20tool",
    link: "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20a%20demo%20of%20the%20WhatsApp%20B2B%20tool",
    linkLabel: 'Book Free Live Demo →',
  },
]

export const aiProjects = [
  {
    slug: 'litter-detection',
    category: 'Applied AI & R&D',
    title: 'Real-Time Litter Detection System',
    impact: { before: '~60 Raw RTSP Feeds', after: 'YOLOv8 + Local VLM Alerts' },
    cardOutcome:
      'Live municipal RTSP multi-stream inference built during research fellowship at CCU, Taiwan.',
    outcome:
      'CCU Taiwan research — ~60 live government RTSP camera feeds processed with YOLOv8, MediaMTX, and a local Vision-Language Model.',
    tech: ['YOLOv8', 'MediaMTX', 'Ollama VLM'],
    fullTech: [
      'Python',
      'YOLOv8',
      'OpenCV',
      'MediaMTX',
      'Ollama (Qwen3-VL 8B)',
    ],
    highlights: [
      'Curated and annotated a custom dataset from ~105GB of raw municipal camera footage; fine-tuned YOLOv8 to 65% detection accuracy.',
      'Real-time multi-stream RTSP ingestion and distribution across ~60 concurrent government camera feeds via MediaMTX.',
      'Integrated and debugged a local VLM (Ollama Qwen3-VL 8B), resolving model-loading failures caused by missing Modelfile renderer/parser directives.',
    ],
    details: ['Faculty-supervised computer vision research under Dr. Pao-Ann Hsiung at CCU, Taiwan.'],
    status: 'research',
    statusLabel: 'CCU Taiwan research',
    whatsappUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20to%20discuss%20an%20Applied%20AI%20or%20computer%20vision%20system",
    link: null,
    linkLabel: null,
  },
  {
    slug: 'smart-cctv',
    category: 'Applied AI & R&D',
    title: 'Smart Local CCTV System',
    impact: { before: 'Passive DVR Footage', after: 'Local AI Zones + Telegram' },
    cardOutcome:
      'Local FastAPI & YOLOv8n dashboard adding zone intrusion alerts to standard Hikvision DVRs.',
    outcome:
      'Turns a standard Hikvision DVR into a local AI security dashboard with zone-based person/vehicle detection and instant Telegram alerts.',
    tech: ['FastAPI', 'YOLOv8n', 'Telegram Alerts'],
    fullTech: [
      'Python',
      'FastAPI',
      'OpenCV',
      'YOLOv8n',
      'ByteTrack',
      'Shapely',
      'Telegram Bot API',
    ],
    highlights: [
      'YOLOv8n + ByteTrack multi-object tracking tuned to filter real-world false positives (pigeons, rain/IR reflections, swaying laundry).',
      'Polygon zone engine (Shapely) with hysteresis, cooldowns, vehicle dwell ("parked") detection, loitering alerts, and cross-camera corroboration.',
      'Browser-based live 6-camera grid, interactive zone editor, searchable snapshot event log, and DVR playback running 100% locally (i5-13500H, 16GB RAM).',
    ],
    details: [
      'Zero cloud dependency—instant Telegram notifications with annotated snapshots directly from local hardware.',
    ],
    status: 'live',
    statusLabel: 'Running locally',
    whatsappUrl:
      "https://wa.me/918199940090?text=Hi%20Purav,%20I%27d%20like%20to%20discuss%20a%20local%20CCTV%20%2F%20AI%20automation%20system",
    link: 'https://github.com/puravkamboj/smartcctv',
    linkLabel: 'View repo →',
  },
]
