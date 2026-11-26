import { useEffect, useState, type ReactNode } from 'react';
import { DICTIONARY, LOCALES, type Locale } from './dictionary';
import { LocaleContext } from './useLocale';

const STORAGE_KEY = 'ular-portfolio-locale';

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes.
  }

  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('ru')) {
    return 'ru';
  }

  return 'en';
}

export function LocaleProvider({ children }: { readonly children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const t = DICTIONARY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', t.meta.description);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors in restricted browsing modes.
    }
  }, [locale, t.meta.description, t.meta.title]);

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}
