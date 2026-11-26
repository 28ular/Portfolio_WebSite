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
    <footer className="mt-16 border-t border-[#222222] bg-[#121212]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-14 text-center sm:px-8 sm:py-16">
        <a
          href="#home"
          className="text-3xl font-bold text-[#FD6F00] transition-transform duration-200 hover:scale-105 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] sm:text-[36px]"
        >
          {PROFILE.brand}
          {PROFILE.brandAccent}
        </a>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {NAV_SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-base font-medium text-gray-400 transition-colors duration-200 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              {t.nav.items[id]}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map(({ label, href, external, icon: Icon }) => (
            <a
              key={href}
              href={href}
              aria-label={label}
              title={label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#1A1A1A] text-gray-300 transition-all duration-200 hover:scale-105 hover:border-[#FD6F00] hover:bg-[#FD6F00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 text-base text-gray-400 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <MailIcon className="h-4 w-4 text-[#FD6F00]" />
              <span>{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={() => void copy(PROFILE.email)}
              aria-label={copyLabel}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] px-2.5 text-xs font-medium text-gray-300 transition-colors duration-200 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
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
            className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
          >
            <PhoneIcon className="h-4 w-4 text-[#FD6F00]" />
            <span>{PROFILE.phoneDisplay}</span>
          </a>

          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[#FD6F00] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
          >
            <TelegramIcon className="h-4 w-4 text-[#FD6F00]" />
            <span>{PROFILE.telegramHandle}</span>
          </a>
        </div>
      </div>

      <div className="bg-[#0F0F0F] px-4 py-7 text-center text-sm text-gray-500">
        {t.footer.rights}
      </div>
    </footer>
  );
}
