import portraitImg from '../images/ularka.png';
import { getSafeExternalUrl, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import { GitHubIcon, MailIcon, PhoneIcon, TelegramIcon } from './Icons';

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
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="text-xl font-semibold text-gray-400 sm:text-2xl">
            {t.hero.greeting}
          </p>
          <p className="mt-1 text-3xl font-bold text-gray-200 sm:text-4xl lg:text-[44px]">
            {t.hero.name}
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-[#FD6F00] sm:text-5xl lg:text-[60px]">
            {t.hero.role}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {t.hero.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {socialLinks.map(({ label, href, external, icon: Icon }) => (
              <a
                key={href}
                href={href}
                aria-label={label}
                title={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#1A1A1A] text-gray-300 transition-all duration-200 hover:scale-105 hover:border-[#FD6F00] hover:bg-[#FD6F00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contactme"
              className="inline-flex h-12 items-center justify-center rounded-[10px] bg-[#FD6F00] px-8 text-base font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#e56400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
            >
              {t.hero.hireMe}
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-[10px] border border-gray-500 px-8 text-base font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.hero.downloadCv}
              </a>
            ) : (
              <button
                type="button"
                onClick={onRequestCv}
                className="inline-flex h-12 cursor-pointer items-center justify-center rounded-[10px] border border-gray-500 px-8 text-base font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                {t.hero.downloadCv}
              </button>
            )}
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-[#2A2A2A] rounded-[16px] border border-[#2A2A2A] bg-[#1A1A1A] py-5">
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="px-4 sm:px-5">
                <dt className="text-lg font-bold text-[#FD6F00] sm:text-2xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs font-medium text-gray-400 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative flex flex-col items-center">
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.portraitAria}
              className="group relative flex h-72 w-72 items-end justify-center overflow-hidden rounded-full border border-[#2F2F35] bg-[#232327] transition-colors duration-300 hover:border-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121212] sm:h-96 sm:w-96 lg:h-[440px] lg:w-[440px]"
            >
              <img
                src={portraitImg}
                alt={t.hero.portraitAlt}
                width={408}
                height={612}
                loading="eager"
                className="h-[94%] w-auto object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-1.5 text-sm font-medium text-gray-300 transition-colors duration-200 hover:border-[#FD6F00] hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
            >
              <TelegramIcon className="h-4 w-4 text-[#FD6F00]" />
              <span>{PROFILE.telegramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
