import { motion } from 'motion/react';
import portraitImg from '../images/ularka.png';
import { getSafeExternalUrl, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import {
  heroLineItem,
  motionTokens,
  staggerContainer,
  TACTILE_BUTTON,
} from '../lib/motion';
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
      className="flex min-h-[92vh] scroll-mt-20 items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-14">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1 lg:col-span-7 xl:col-span-8"
        >
          <motion.div
            variants={heroLineItem}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#A1A1AA]"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FD6F00]" aria-hidden="true" />
              <span>{t.hero.availability}</span>
            </span>
            <span className="text-white/20" aria-hidden="true">/</span>
            <span className="whitespace-nowrap text-[#F5F5F7]">{t.hero.name}</span>
          </motion.div>

          <h1 className="mt-6 text-4xl font-bold leading-[0.98] tracking-tight sm:text-6xl xl:text-[84px]">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={heroLineItem} className="block text-[#F5F5F7]">
                {t.hero.roleTop}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span variants={heroLineItem} className="block text-[#FD6F00]">
                {t.hero.roleBottom}
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={heroLineItem}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-xl sm:leading-relaxed"
          >
            {t.hero.summary}
          </motion.p>

          <motion.div
            variants={heroLineItem}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#contactme"
              {...TACTILE_BUTTON}
              className="group/cta inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FD6F00] px-7 text-base font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#FF821F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
            >
              <span>{t.hero.hireMe}</span>
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </motion.a>

            {cvUrl ? (
              <motion.a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...TACTILE_BUTTON}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#141418] px-6 text-base font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{t.hero.downloadCv}</span>
              </motion.a>
            ) : (
              <motion.button
                type="button"
                onClick={onRequestCv}
                {...TACTILE_BUTTON}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#141418] px-6 text-base font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{t.hero.requestCv}</span>
              </motion.button>
            )}

            <div className="flex items-center gap-2 sm:ml-2">
              {socialLinks.map(({ label, href, external, icon: Icon }) => (
                <motion.a
                  key={href}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  {...TACTILE_BUTTON}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141418] text-[#D4D4DC] transition-colors duration-150 hover:border-[#FD6F00]/60 hover:text-[#FD6F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            variants={heroLineItem}
            className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
          >
            {t.hero.pillars.map((pillar) => (
              <div key={pillar.value}>
                <dt className="font-mono text-base font-semibold text-[#F5F5F7]">
                  {pillar.value}
                </dt>
                <dd className="mt-1 text-sm text-[#A1A1AA]">{pillar.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.hero, delay: 0.16, ease: motionTokens.ease }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end xl:col-span-4"
        >
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.portraitAria}
            className="group relative block aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition-colors duration-200 hover:border-[#FD6F00]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0D] lg:max-w-none"
          >
            <img
              src={portraitImg}
              alt={t.hero.portraitAlt}
              width={408}
              height={612}
              loading="eager"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#0B0B0D]/90 px-5 py-3.5 backdrop-blur-sm">
              <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                {t.hero.name}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FD6F00]">
                <span>{PROFILE.telegramHandle}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
