import { aiProjects, coreProjects } from './projects.js'
import { caseStudies } from './caseStudies.js'
import { homeFaqs } from './faqs.js'
import { getServiceBySlug, serviceLandingData } from './services.js'
import { normalizePath } from '../utils/router.js'

const SITE_URL = 'https://puravkamboj.com'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-preview.png`

const allProjects = [...coreProjects, ...aiProjects]

const basePerson = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Purav Kamboj',
  jobTitle: 'Systems Engineer & B2B Product Builder',
  url: SITE_URL,
  email: 'mailto:purav@puravkamboj.com',
  telephone: '+91-8199940090',
  sameAs: ['https://linkedin.com/in/puravkamboj', 'https://github.com/puravkamboj'],
  homeLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karnal',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
  },
  knowsAbout: [
    'Custom ERP Development',
    'Tally Prime XML Automation',
    'WhatsApp Cloud API',
    'Django',
    'PostgreSQL',
    'Node.js',
    'MySQL',
    'FastAPI',
    'YOLOv8 Computer Vision',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-8199940090',
    email: 'purav@puravkamboj.com',
    contactType: 'customer service',
    url: 'https://wa.me/918199940090',
    availableLanguage: ['English', 'Hindi'],
  },
}

const baseBusiness = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: 'Purav Kamboj — Systems Engineering & B2B Product Building',
  url: SITE_URL,
  image: DEFAULT_OG_IMAGE,
  telephone: '+91-8199940090',
  email: 'purav@puravkamboj.com',
  provider: { '@id': `${SITE_URL}/#person` },
  areaServed: [
    { '@type': 'City', name: 'Karnal' },
    { '@type': 'State', name: 'Haryana' },
    { '@type': 'City', name: 'Chandigarh' },
    { '@type': 'Place', name: 'Delhi NCR' },
    { '@type': 'Country', name: 'India' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom Software & Automation Services',
    itemListElement: serviceLandingData.map((s) => ({
      '@type': 'Offer',
      url: `${SITE_URL}${s.path}`,
      itemOffered: {
        '@type': 'Service',
        name: s.cardTitle,
        description: s.cardDescription,
        provider: { '@id': `${SITE_URL}/#person` },
      },
    })),
  },
}

const erpWalkthroughVideo = {
  '@type': 'VideoObject',
  name: 'Multi-Tenant Business Management ERP Walkthrough (Django + PostgreSQL)',
  description:
    'Walkthrough of a schema-isolated multi-tenant Django and PostgreSQL ERP featuring procurement, QC lab gating, GST invoicing, Tally XML export, and WhatsApp automation.',
  thumbnailUrl: `${SITE_URL}/images/projects/erp/thumbnail.webp`,
  uploadDate: '2026-12-17T19:45:00+05:30',
  duration: 'PT1M',
  embedUrl: 'https://www.youtube.com/embed/qTiSP-RNQ7s',
  contentUrl: 'https://youtu.be/qTiSP-RNQ7s',
}

const parkhWalkthroughVideo = {
  '@type': 'VideoObject',
  name: 'Full-Stack Corporate Website, Custom Admin CMS & Lead CRM Walkthrough',
  description:
    'Walkthrough of a Node.js, Express, and MySQL company website with JWT/bcrypt Admin CMS, dynamic catalogue, and Enquiry Lead CRM.',
  thumbnailUrl: `${SITE_URL}/images/projects/corporate-cms/thumbnail.webp`,
  uploadDate: '2026-12-08T16:00:00+05:30',
  duration: 'PT1M10S',
  embedUrl: 'https://www.youtube.com/embed/gQaRcuzvs6U',
  contentUrl: 'https://youtu.be/gQaRcuzvs6U',
}

function buildFaqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

function buildBreadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function resolveSeoRoute(rawPath = '/') {
  const path = normalizePath(rawPath)

  // Service landing pages
  const serviceSlug = path.replace(/^\/|\/$/g, '')
  const service = getServiceBySlug(serviceSlug)
  if (service) {
    const canonical = `${SITE_URL}${service.path}`
    return {
      type: 'service',
      path: service.path,
      data: service,
      meta: {
        title: service.seoTitle,
        description: service.seoDescription,
        canonical,
        ogImage: DEFAULT_OG_IMAGE,
      },
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          basePerson,
          baseBusiness,
          {
            '@type': 'Service',
            name: service.cardTitle,
            description: service.seoDescription,
            url: canonical,
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: ['Karnal', 'Haryana', 'Chandigarh', 'Delhi NCR', 'India'],
          },
          buildFaqSchema(service.faqs),
          buildBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: service.cardTitle, path: service.path },
          ]),
        ],
      },
    }
  }

  // Project case study pages: /projects/<slug>/
  const projMatch = path.match(/^\/projects\/([^/]+)\/$/)
  if (projMatch) {
    const project = allProjects.find((p) => p.slug === projMatch[1])
    if (project) {
      const canonical = `${SITE_URL}/projects/${project.slug}/`
      const ogImage = project.image ? `${SITE_URL}${project.image}` : DEFAULT_OG_IMAGE
      const title = `${project.title} — Detailed Case Study | Purav Kamboj`
      const rawSummary = caseStudies[project.slug]?.executiveSummary || project.outcome
      const cleanSummary = rawSummary.replace(/[`*]/g, '')
      const description = `${cleanSummary}`.slice(0, 320)

      const graph = [
        basePerson,
        {
          '@type': 'SoftwareApplication',
          name: project.title,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description,
          url: canonical,
          creator: { '@id': `${SITE_URL}/#person` },
          keywords: (project.fullTech || project.tech).join(', '),
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/#projects' },
          { name: project.title, path: `/projects/${project.slug}/` },
        ]),
      ]
      if (project.youtubeId === 'gQaRcuzvs6U') {
        graph.push(parkhWalkthroughVideo)
      } else if (project.youtubeId === 'qTiSP-RNQ7s') {
        graph.push(erpWalkthroughVideo)
      }

      return {
        type: 'project',
        path: `/projects/${project.slug}/`,
        data: project,
        meta: {
          title,
          description,
          canonical,
          ogImage,
        },
        schema: {
          '@context': 'https://schema.org',
          '@graph': graph,
        },
      }
    }
  }

  // Recognized Home route vs fallback 404 for unknown paths
  const isHome = path === '/'
  return {
    type: isHome ? 'home' : 'not-found',
    path: isHome ? '/' : path,
    data: null,
    meta: {
      title: isHome
        ? 'Purav Kamboj — Systems Engineer & B2B Product Builder | ERPs, Automation & Applied AI'
        : 'Page Not Found | Purav Kamboj',
      description:
        'Purav Kamboj is a Systems Engineer & B2B Product Builder architecting multi-tenant ERPs, Tally/WhatsApp operational automation, custom CRMs, and applied computer vision systems with Django, Node.js, PostgreSQL, and FastAPI.',
      canonical: isHome ? `${SITE_URL}/` : `${SITE_URL}${path}`,
      ogImage: DEFAULT_OG_IMAGE,
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        basePerson,
        baseBusiness,
        buildFaqSchema(homeFaqs),
        erpWalkthroughVideo,
        parkhWalkthroughVideo,
      ],
    },
  }
}

export const ALL_PRERENDER_ROUTES = [
  '/',
  ...serviceLandingData.map((s) => s.path),
  ...allProjects.map((p) => `/projects/${p.slug}/`),
]
