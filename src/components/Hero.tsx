import portraitImg from '../images/ularka.png';
import { getSafeExternalUrl, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
} from './Icons';

interface HeroProps {
  readonly onRequestCv: () => void;
}

export function Hero({ onRequestCv }: HeroProps) {
  const { t } = useLocale();
  const cvUrl = getSafeExternalUrl(import.meta.env.VITE_CV_URL);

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

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-x-clip border-b border-white/[0.06] py-12 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FD6F00]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FD6F00]/30 bg-[#FD6F00]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#FFA35C]">
            <span className="h-2 w-2 rounded-full bg-[#FD6F00]" aria-hidden="true" />
            <span>{t.hero.availability}</span>
          </div>

          <p className="text-base font-medium text-[#A8A8B3] sm:text-lg">{t.hero.greeting}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
            {t.hero.name}
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-[#FD6F00] sm:text-5xl lg:text-6xl">
            {t.hero.role}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A8A8B3] sm:text-lg">
            {t.hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contactme"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FD6F00] px-6 text-base font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#FF8524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E10]"
            >
              <span>{t.hero.hireMe}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#16161A] px-6 text-base font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{t.hero.downloadCv}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onRequestCv}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#16161A] px-6 text-base font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{t.hero.requestCv}</span>
              </button>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {socialLinks.map(({ label, href, external, icon: Icon }) => (
              <a
                key={href}
                href={href}
                aria-label={label}
                title={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#16161A] text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:bg-[#FD6F00]/10 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
            {t.hero.pillars.map((pillar) => (
              <div
                key={pillar.value}
                className="rounded-xl border border-white/[0.06] bg-[#141418] p-4"
              >
                <dt className="font-mono text-base font-semibold text-[#FD6F00]">
                  {pillar.value}
                </dt>
                <dd className="mt-1 text-sm text-[#A8A8B3]">{pillar.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#FD6F00]/25 via-transparent to-white/10 blur-xl"
            />
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.portraitAria}
              className="group relative block h-64 w-64 overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-[#202028] to-[#121216] transition-colors duration-200 hover:border-[#FD6F00]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E0E10] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]"
            >
              <img
                src={portraitImg}
                alt={t.hero.portraitAlt}
                width={408}
                height={612}
                loading="eager"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#16161A]/95 px-4 py-2 font-mono text-xs font-medium text-[#F5F5F7] shadow-lg backdrop-blur-sm transition-colors duration-150 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <TelegramIcon className="h-3.5 w-3.5 text-[#FD6F00]" />
              <span>{PROFILE.telegramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
