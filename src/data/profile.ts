import type { NavSectionId } from '../i18n/dictionary';

export const NAV_SECTIONS: readonly NavSectionId[] = [
  'home',
  'services',
  'about',
  'portfolio',
  'contactme',
] as const;

export const PROFILE = {
  brand: 'ULAR',
  brandAccent: '.',
  ownerEn: 'Mateev Ular',
  ownerRu: 'Матеев Улар',
  email: 'ularmateev27@gmail.com',
  phoneDisplay: '+996 148 867 695',
  phoneHref: 'tel:+996148867695',
  telegramHandle: '@Merts228',
  telegramUrl: 'https://t.me/Merts228',
  githubHandle: '28ular',
  githubUrl: 'https://github.com/28ular',
} as const;

export const CORE_STACK: readonly string[] = [
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'JavaScript (ES2022+)',
  'HTML5 & Semantics',
  'REST API',
  'Responsive UI',
  'WCAG AA',
  'Git & GitHub',
] as const;

export function getSafeExternalUrl(raw: string | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}
