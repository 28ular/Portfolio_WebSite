import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LOCALES, type Locale, type NavSectionId } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import { NAV_SECTIONS, PROFILE } from '../data/profile';
import { TACTILE_BUTTON } from '../lib/motion';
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
      className="inline-flex items-center rounded-xl border border-white/10 bg-[#141418] p-1"
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
              active
                ? 'bg-[#FD6F00] text-[#0B0B0D]'
                : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0D]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1480px] items-center justify-between gap-4 px-5 sm:h-20 sm:px-8 lg:px-14">
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex items-baseline font-mono text-2xl font-bold tracking-tight text-[#F5F5F7] transition-opacity duration-150 hover:opacity-90 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
        >
          <span>{PROFILE.brand}</span>
          <span className="text-[#FD6F00]">{PROFILE.brandAccent}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_SECTIONS.map((id) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                  isActive
                    ? 'bg-white/[0.06] text-[#FD6F00]'
                    : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#F5F5F7]'
                }`}
              >
                {t.nav.items[id]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden md:block">
            <LocaleSwitcher
              locale={locale}
              onChange={setLocale}
              ariaLabel={t.nav.languageLabel}
            />
          </div>

          <motion.a
            href="#contactme"
            {...TACTILE_BUTTON}
            className="hidden h-10 items-center justify-center rounded-xl bg-[#FD6F00] px-5 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] sm:inline-flex"
          >
            {t.nav.hireMe}
          </motion.a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#141418] text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/50 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] md:hidden"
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
            className="fixed inset-x-0 bottom-0 top-16 z-30 bg-black/75 backdrop-blur-xs sm:top-20 md:hidden"
          />
          <div
            id="mobile-nav"
            className="relative z-40 border-b border-white/10 bg-[#111115] px-5 pb-6 pt-4 shadow-2xl md:hidden"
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
                    className={`flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] ${
                      isActive
                        ? 'bg-[#FD6F00]/15 text-[#FD6F00]'
                        : 'text-[#D4D4DC] hover:bg-white/[0.05] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {t.nav.items[id]}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
              <LocaleSwitcher
                locale={locale}
                onChange={setLocale}
                ariaLabel={t.nav.languageLabel}
              />

              <a
                href="#contactme"
                onClick={closeMenu}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#FD6F00] px-4 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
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
