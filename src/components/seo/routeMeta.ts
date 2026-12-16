import { buildFaqJsonLd } from '../../sections/faq/faqData';
import { ARKVOID_BRAND } from '../../styles/tokens';

export const SITE_URL = 'https://arkvoid.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export interface RouteMetaSpec {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
}

export const ROUTE_META: Record<string, RouteMetaSpec> = {
  '/': {
    path: '/',
    title: 'Arkvoid: Persistent AI Cultivation World, Engine and Platform',
    description:
      'Arkvoid is a persistent cultivation fantasy world where AI characters remember you and keep living while you are away. In build, browser and phone first.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/world': {
    path: '/world',
    title: 'World — Arkvoid Persistent AI Cultivation Game',
    description:
      "Explore Arkvoid's seven regions, nine realms, and AI characters with memory inside a persistent cultivation xianxia game world in build.",
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/engine': {
    path: '/engine',
    title: 'Engine — Arkvoid Living World & Rule Ledger',
    description:
      "See how Arkvoid's living world engine pairs a permanent event record with rule-checked AI characters and bounded simulation budgets.",
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/platform': {
    path: '/platform',
    title: 'Platform — Browser, Phone & Spatial Concepts | Arkvoid',
    description:
      'Arkvoid starts on browser and phone, testing headsets next, toward a spatial computing fantasy platform. Custom glasses are a concept only.',
    priority: '0.8',
    changefreq: 'weekly',
  },
  '/research': {
    path: '/research',
    title: 'Research Targets — Memory, Latency & Cost | Arkvoid',
    description:
      'Targets Arkvoid is testing against baselines: 95%+ factual memory recall, lower repeat latency, and 70% lower background character cost.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/roadmap': {
    path: '/roadmap',
    title: 'Roadmap — Evidence-Gated Milestones | Arkvoid',
    description:
      "Arkvoid's development roadmap from October 2026: each build target opens only when the previous milestone is proven in testing.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/invest': {
    path: '/invest',
    title: 'Invest — Proof First & Round Plan | Arkvoid',
    description:
      'Why now, proof pillars, planned round allocation, and honest risks for Arkvoid Inc., founded by Manish Talukdar.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/faq': {
    path: '/faq',
    title: "FAQ — Answers About Arkvoid's AI World & Engine",
    description:
      "Direct answers about Arkvoid's persistent cultivation game world, AI character memory, browser and phone access, pricing, and email privacy.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/waitlist': {
    path: '/waitlist',
    title: 'Join the Waitlist — Early Access | Arkvoid',
    description:
      "Request early access to Arkvoid's browser and phone cultivation world for players, builders, researchers, investors, and co-founders.",
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/privacy': {
    path: '/privacy',
    title: 'Privacy Policy — Arkvoid Inc.',
    description:
      'Plain-language privacy commitments for arkvoid.com and early access waitlist communications.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Use — Arkvoid Inc.',
    description:
      'Terms governing pre-launch materials, roadmaps, targets, and concept visuals on arkvoid.com.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  '/notices': {
    path: '/notices',
    title: 'Legal Notices & Disclosures — Arkvoid Inc.',
    description:
      'Important disclosures and company notices for Arkvoid Inc., founded by Manish Talukdar.',
    priority: '0.3',
    changefreq: 'yearly',
  },
};

export function getCanonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildBaseSchemas() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: ARKVOID_BRAND.legalEntity,
    alternateName: 'Arkvoid',
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    email: ARKVOID_BRAND.email,
    sameAs: [ARKVOID_BRAND.xUrl],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Arkvoid',
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: ARKVOID_BRAND.founder,
    jobTitle: 'Founder',
    email: `mailto:${ARKVOID_BRAND.email}`,
    worksFor: { '@id': `${SITE_URL}/#organization` },
  };

  const videoGame = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': `${SITE_URL}/#game`,
    name: 'Arkvoid',
    genre: ['Cultivation', 'Xianxia', 'Fantasy'],
    gamePlatform: ['Web Browser', 'Mobile'],
    applicationCategory: 'Game',
    creativeWorkStatus: 'In development',
    description:
      'Arkvoid is a persistent AI cultivation fantasy world where AI characters with memory keep living while you are away, built atop a permanent event record and rule engine. Currently in development (browser and phone first).',
    publisher: { '@id': `${SITE_URL}/#organization` },
    url: SITE_URL,
    image: OG_IMAGE_URL,
  };

  return [organization, website, videoGame, person];
}

export function buildRouteSchemas(path: string) {
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
  const schemas: Record<string, unknown>[] = [...buildBaseSchemas()];
  if (normalized === '/' || normalized === '/faq') {
    schemas.push(buildFaqJsonLd());
  }
  return schemas;
}
