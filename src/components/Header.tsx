import { useEffect, useState } from 'react';
import { LOCALES, type Locale, type NavSectionId } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import { NAV_SECTIONS, PROFILE } from '../data/profile';
import { CloseIcon, MenuIcon } from './Icons';

function LocaleSwitcher({
  locale,
  onChange,
  ariaLabel,
}: {
  readonly locale: Locale;
  readonly onChange: (next: Locale) => void;
  readonly ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-[10px] border border-[#2A2A2A] bg-[#1A1A1A] p-1"
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
              active
                ? 'bg-[#FD6F00] text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    const elements = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId;
            if (NAV_SECTIONS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#222222] bg-[#121212]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-[28px] font-bold tracking-tight text-[#FD6F00] transition-opacity duration-200 hover:opacity-90 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] sm:text-[30px]"
        >
          {PROFILE.brand}
          {PROFILE.brandAccent}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:gap-10 md:flex">
          {NAV_SECTIONS.map((id) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`text-base font-medium transition-colors duration-200 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                  isActive
                    ? 'text-[#FD6F00]'
                    : 'text-gray-400 hover:text-[#FD6F00]'
                }`}
              >
                {t.nav.items[id]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <LocaleSwitcher
              locale={locale}
              onChange={setLocale}
              ariaLabel={t.nav.languageLabel}
            />
          </div>

          <a
            href="#contactme"
            className="hidden h-[43px] items-center justify-center rounded-[10px] bg-[#FD6F00] px-6 text-base font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#e56400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] sm:inline-flex"
          >
            {t.nav.hireMe}
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-[#2A2A2A] bg-[#1A1A1A] text-white transition-colors duration-200 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-x-0 bottom-0 top-20 z-30 bg-black/70 backdrop-blur-xs md:hidden"
          />
          <div
            id="mobile-nav"
            className="relative z-40 border-b border-[#2A2A2A] bg-[#161616] px-4 pb-6 pt-4 shadow-2xl sm:px-8 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_SECTIONS.map((id) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-11 items-center rounded-[10px] px-4 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                      isActive
                        ? 'bg-[#FD6F00]/15 text-[#FD6F00]'
                        : 'text-gray-300 hover:bg-[#1A1A1A] hover:text-[#FD6F00]'
                    }`}
                  >
                    {t.nav.items[id]}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#2A2A2A] pt-4">
              <LocaleSwitcher
                locale={locale}
                onChange={setLocale}
                ariaLabel={t.nav.languageLabel}
              />

              <a
                href="#contactme"
                onClick={closeMenu}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] bg-[#FD6F00] px-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#e56400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.nav.hireMe}
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
