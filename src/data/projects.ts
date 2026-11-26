import type { LocalizedText } from '../i18n/dictionary';

export const PROJECT_TAGS = [
  'Telegram Mini App',
  'FinTech & Billing',
  'Full-Stack',
  'VPN',
  'React',
  'TypeScript',
  'EdTech / LMS',
  'Telegram Bot',
  'Web Platform',
  'Interactive Map',
  'EcoTech',
  'UI/UX',
  'Web Development',
  'Product Studio',
  'Social Impact',
  'Startup',
] as const;

export type ProjectTag = (typeof PROJECT_TAGS)[number];

export type CoverPattern = 'mesh' | 'grid' | 'topo' | 'blocks' | 'orbit';

interface ProjectBase {
  readonly id: string;
  readonly caseNumber: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly tags: readonly ProjectTag[];
  readonly year: string;
}

export interface PublishedProject extends ProjectBase {
  readonly status: 'published';
  readonly coverPattern: CoverPattern;
  readonly previewUrl?: string;
  readonly githubUrl?: string;
  readonly demoUrl?: string;
}

export interface DraftProjectSlot extends ProjectBase {
  readonly status: 'draft';
  readonly slotCode: string;
  readonly previewUrl?: undefined;
  readonly githubUrl?: undefined;
  readonly demoUrl?: undefined;
}

export type ProjectItem = PublishedProject | DraftProjectSlot;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'ghostface-vpn',
    caseNumber: '01',
    status: 'published',
    coverPattern: 'mesh',
    year: '2026',
    title: {
      en: 'GhostFaceVPN',
      ru: 'GhostFaceVPN',
    },
    summary: {
      en: 'Commercial Telegram VPN (@Ghost_Face_VPN_bot) with a custom Mini App, billing, and admin panel. Automated key delivery, renewals, card/SBP/crypto/Stars payments, and referral payouts run end-to-end without manual ops.',
      ru: 'Коммерческий VPN в Telegram (@Ghost_Face_VPN_bot) с собственным Mini App, биллингом и админкой. Автовыдача и продление ключей, оплата картами/СБП, криптой и Stars, реферальный баланс и промокоды работают без участия менеджера.',
    },
    tags: ['Telegram Mini App', 'FinTech & Billing', 'Full-Stack', 'VPN'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: 'https://t.me/Ghost_Face_VPN_bot',
  },
  {
    id: 'merts-platform',
    caseNumber: '02',
    status: 'published',
    coverPattern: 'grid',
    year: '2026',
    title: {
      en: 'MertsPlatform',
      ru: 'MertsPlatform',
    },
    summary: {
      en: 'Course LMS with video lessons, homework submissions, mentor grading queues, and instant Telegram bot alerts. Replaced manual group tracking with clear progress visibility for students and mentors.',
      ru: 'Учебная LMS для онлайн-курсов: видеоуроки, сдача домашек, проверка работ менторами и уведомления в Telegram-боте. Сняла ручную рутину по группам и дала студентам прозрачный трекинг прогресса.',
    },
    tags: ['React', 'TypeScript', 'EdTech / LMS', 'Telegram Bot'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: 'https://mertsplatform.vercel.app/',
  },
  {
    id: 'tree-tracker',
    caseNumber: '03',
    status: 'published',
    coverPattern: 'topo',
    year: '2025',
    title: {
      en: 'TreeTracker',
      ru: 'TreeTracker',
    },
    summary: {
      en: 'Interactive map service tracking planted urban trees with GPS coordinates and live health status. Gives volunteers and sponsors verifiable survival tracking instead of static spreadsheets.',
      ru: 'Веб-сервис учёта городских посадок на интерактивной карте с геолокацией и статусом каждого саженца. Помогает волонтёрам и партнёрам контролировать приживаемость деревьев вместо таблиц и бумажных отчётов.',
    },
    tags: ['Web Platform', 'Interactive Map', 'EcoTech', 'UI/UX'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'geeks-pro',
    caseNumber: '04',
    status: 'published',
    coverPattern: 'blocks',
    year: '2025',
    title: {
      en: 'GeeksPro',
      ru: 'GeeksPro',
    },
    summary: {
      en: 'Product studio and accelerator at Geeks where junior developers ship client orders and internal apps under senior review. Bridges graduates straight into real production work.',
      ru: 'IT-студия и акселератор при Geeks, где джуны под ревью менторов делают коммерческие заказы и внутренние продукты. Выпускники выходят на рынок с реальными продакшен-кейсами в портфолио.',
    },
    tags: ['Web Development', 'UI/UX', 'Product Studio', 'Full-Stack'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'enactus',
    caseNumber: '05',
    status: 'published',
    coverPattern: 'orbit',
    year: '2025',
    title: {
      en: 'Enactus',
      ru: 'Enactus',
    },
    summary: {
      en: 'Web showcase for student-led social and environmental startups within Enactus. Gives teams a clean public presence for regional partners, judges, and sponsors.',
      ru: 'Веб-витрина студенческих социальных и эко-стартапов в рамках Enactus. Помогает командам презентовать результаты проектов партнёрам, жюри и донорам региона.',
    },
    tags: ['Social Impact', 'Startup', 'Web Platform'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: undefined,
  },
];
