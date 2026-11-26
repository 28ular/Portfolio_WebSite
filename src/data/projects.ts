import type { LocalizedText } from '../i18n/dictionary';

export const PROJECT_TAGS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'UI/UX',
  'API',
] as const;

export type ProjectTag = (typeof PROJECT_TAGS)[number];

interface ProjectBase {
  readonly id: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly tags: readonly ProjectTag[];
  readonly year: string;
}

export interface PublishedProject extends ProjectBase {
  readonly status: 'published';
  readonly previewUrl: string | null;
  readonly githubUrl: string | null;
  readonly demoUrl: string | null;
}

export interface DraftProjectSlot extends ProjectBase {
  readonly status: 'draft';
  readonly slotCode: string;
  readonly previewUrl: null;
  readonly githubUrl: null;
  readonly demoUrl: null;
}

export type ProjectItem = PublishedProject | DraftProjectSlot;

/**
 * Единый конфиг портфолио.
 * Чтобы добавить свой реальный проект за пару минут:
 * 1. Замени один из draft-слотов ниже (или добавь новый объект) со status: 'published'.
 * 2. Заполни title/summary на en и ru, выбери tags, укажи previewUrl (или null), githubUrl и demoUrl.
 * Компоненты Portfolio автоматически подхватят карточку, теги и ссылки.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'slot-01',
    status: 'draft',
    slotCode: '01',
    year: '2026',
    title: {
      en: 'Web Application — Slot 01',
      ru: 'Веб-приложение — Слот 01',
    },
    summary: {
      en: 'Reserved for an upcoming React + TypeScript product with interactive flows, typed API layer, and full responsive layout.',
      ru: 'Подготовленный слот под будущий проект на React и TypeScript с интерактивными сценариями, типизированным API и адаптивом.',
    },
    tags: ['React', 'TypeScript', 'API'],
    previewUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'slot-02',
    status: 'draft',
    slotCode: '02',
    year: '2026',
    title: {
      en: 'UI System & Landing — Slot 02',
      ru: 'UI-система и лендинг — Слот 02',
    },
    summary: {
      en: 'Reserved for a design-focused interface built on a 4px/8px grid, accessible color tokens, and smooth micro-interactions.',
      ru: 'Подготовленный слот под интерфейсный проект на сетке 4px/8px, доступных дизайн-токенах и аккуратных микровзаимодействиях.',
    },
    tags: ['UI/UX', 'Tailwind CSS', 'Vite'],
    previewUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'slot-03',
    status: 'draft',
    slotCode: '03',
    year: '2026',
    title: {
      en: 'Interactive Tool — Slot 03',
      ru: 'Интерактивный сервис — Слот 03',
    },
    summary: {
      en: 'Reserved for a performance-tuned client tool featuring clean state management, live filtering, and zero-bloat bundle.',
      ru: 'Подготовленный слот под быстрый клиентский сервис с чистым управлением состоянием, фильтрацией и лёгкой сборкой.',
    },
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    previewUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
];
