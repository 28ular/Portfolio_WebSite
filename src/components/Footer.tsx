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
    <footer className="border-t border-white/10 bg-[#08080A]">
      <div className="mx-auto w-full max-w-[1480px] px-5 py-12 sm:px-8 sm:py-16 lg:px-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-baseline font-mono text-2xl font-bold tracking-tight text-[#F5F5F7] transition-opacity duration-150 hover:opacity-90 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <span>{PROFILE.brand}</span>
              <span className="text-[#FD6F00]">{PROFILE.brandAccent}</span>
            </a>
            <p className="mt-2 text-sm text-[#A1A1AA]">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-md py-1 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.nav.items[id]}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            {socialLinks.map(({ label, href, external, icon: Icon }) => (
              <a
                key={href}
                href={href}
                aria-label={label}
                title={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141418] text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00] hover:bg-[#FD6F00] hover:text-[#0B0B0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#A1A1AA]">
          <div className="inline-flex flex-wrap items-center gap-2">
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
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#141418] px-2.5 text-xs font-medium text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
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

      <div className="border-t border-white/10 bg-[#060608]">
        <div className="mx-auto flex w-full max-w-[1480px] flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-[#7D7D87] sm:flex-row sm:px-8 lg:px-14">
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
