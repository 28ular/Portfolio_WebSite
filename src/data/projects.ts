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

/**
 * Единый конфиг портфолио.
 * Чтобы добавить новый проект: добавь объект со status: 'published',
 * заполни title/summary на en и ru, выбери tags, укажи previewUrl/githubUrl/demoUrl
 * (если ссылки нет — передай undefined, кнопка не отрендерится).
 */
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
      en: 'Commercial VPN service powered by a Telegram bot (@Ghost_Face_VPN_bot) with a custom Mini App, billing, and user dashboard. Automated subscription provisioning and renewals, multi-method payments (bank cards/SBP, crypto, Telegram Stars), referral system with internal balance, promo codes, smart traffic routing, and an admin panel.',
      ru: 'Коммерческий VPN-сервис на базе Telegram-бота (@Ghost_Face_VPN_bot) с собственным Mini App, биллингом и личным кабинетом. Автоматическая выдача и продление подписок, приём платежей (банковские карты/СБП, криптовалюта, Telegram Stars), реферальная программа с внутренним балансом, промокоды, умная маршрутизация трафика и панель администрирования.',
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
      en: 'Modern Learning Management System (LMS) for online education and student mentorship combining video lessons, hands-on practice, and mentor feedback. Automates homework submissions, progress tracking, and instant Telegram bot notifications, while giving mentors streamlined grading and group management tools.',
      ru: 'Современная образовательная платформа (LMS) для онлайн-обучения и сопровождения студентов, объединяющая видеоуроки, практику и обратную связь от наставников. Автоматизирует учебный процесс: сдача домашних заданий, трекинг прогресса и мгновенные уведомления через Telegram-бота, а для менторов — удобная проверка работ и управление учебными группами.',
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
      en: 'EcoTech digital platform for monitoring and accounting planted trees, making urban greening transparent and measurable. Tracks the condition, geolocation, and growth of every sapling on an interactive map, engaging volunteers, businesses, and local communities in restoring green spaces.',
      ru: 'Экологический проект и цифровая платформа для мониторинга и учёта высаженных деревьев, делающая озеленение городов прозрачным и измеримым. Позволяет отслеживать состояние, геолокацию и рост каждого саженца на интерактивной карте, вовлекая волонтёров, бизнес и городские сообщества в восстановление зелёных зон.',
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
      en: 'IT studio and career accelerator at Geeks IT Academy where graduates and junior developers gain real-world commercial experience under senior mentorship. Teams deliver real business orders and build in-house digital products through the full development lifecycle — from UI/UX design to production launch.',
      ru: 'IT-студия и карьерный акселератор на базе IT-академии Geeks, где выпускники и начинающие разработчики получают первый реальный коммерческий опыт под руководством менторов. Команды работают над заказами от бизнеса и созданием собственных цифровых продуктов, проходя полный цикл разработки — от проектирования интерфейса до запуска сервиса.',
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
      en: 'Digital showcase and initiatives within Enactus, an international non-profit organization uniting students, entrepreneurs, and business leaders to launch sustainable social and environmental startups addressing regional challenges.',
      ru: 'Цифровая витрина и проекты в рамках международной некоммерческой организации Enactus, объединяющей студентов, предпринимателей и лидеров бизнеса для запуска социальных и экологических стартапов, решающих реальные задачи региона.',
    },
    tags: ['Social Impact', 'Startup', 'Web Platform'],
    previewUrl: undefined,
    githubUrl: undefined,
    demoUrl: undefined,
  },
];
