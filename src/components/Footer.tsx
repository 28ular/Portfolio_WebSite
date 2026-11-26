import { NAV_SECTIONS, PROFILE } from '../data/profile';
import { useCopyText } from '../hooks/useCopyText';
import { useLocale } from '../i18n/useLocale';
import { CheckIcon, CopyIcon, GitHubIcon, MailIcon, PhoneIcon, TelegramIcon } from './Icons';

export function Footer() {
  const { t } = useLocale();
  const { status: copyStatus, copy } = useCopyText();

  const socialLinks = [
    {
      label: `Telegram (${PROFILE.telegramHandle})`,
      href: PROFILE.telegramUrl,
      external: true,
      icon: TelegramIcon,
    },
    {
      label: `GitHub (${PROFILE.githubHandle})`,
      href: PROFILE.githubUrl,
      external: true,
      icon: GitHubIcon,
    },
    {
      label: `${t.contact.emailLabel}: ${PROFILE.email}`,
      href: `mailto:${PROFILE.email}`,
      external: false,
      icon: MailIcon,
    },
    {
      label: `${t.contact.phoneLabel}: ${PROFILE.phoneDisplay}`,
      href: PROFILE.phoneHref,
      external: false,
      icon: PhoneIcon,
    },
  ] as const;

  const copyLabel =
    copyStatus === 'copied'
      ? t.contact.copiedEmail
      : copyStatus === 'error'
        ? t.contact.copyFailed
        : t.contact.copyEmail;

  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0C]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-baseline font-mono text-3xl font-bold tracking-tight text-[#F5F5F7] transition-opacity duration-150 hover:opacity-90 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <span>{PROFILE.brand}</span>
              <span className="text-[#FD6F00]">{PROFILE.brandAccent}</span>
            </a>
            <p className="mt-2 text-sm text-[#A8A8B3]">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-md px-2 py-1 text-sm font-medium text-[#A8A8B3] transition-colors duration-150 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.nav.items[id]}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map(({ label, href, external, icon: Icon }) => (
              <a
                key={href}
                href={href}
                aria-label={label}
                title={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#16161A] text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00] hover:bg-[#FD6F00] hover:text-[#0E0E10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#A8A8B3]">
            <div className="inline-flex flex-wrap items-center justify-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <MailIcon className="h-4 w-4 text-[#FD6F00]" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={() => void copy(PROFILE.email)}
                aria-label={copyLabel}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#16161A] px-2.5 text-xs font-medium text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {copyStatus === 'copied' ? (
                  <CheckIcon className="h-3.5 w-3.5 text-[#FD6F00]" />
                ) : (
                  <CopyIcon className="h-3.5 w-3.5" />
                )}
                <span aria-live="polite">{copyLabel}</span>
              </button>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <PhoneIcon className="h-4 w-4 text-[#FD6F00]" />
              <span>{PROFILE.phoneDisplay}</span>
            </a>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <TelegramIcon className="h-4 w-4 text-[#FD6F00]" />
              <span>{PROFILE.telegramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] bg-[#08080A]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#8A8A96] sm:flex-row sm:px-6 lg:px-8">
          <p>{t.footer.rights}</p>
          <a
            href="#home"
            className="transition-colors duration-150 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
          >
            {t.footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
