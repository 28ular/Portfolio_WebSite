import { motion } from 'motion/react';
import { CORE_STACK, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import { fadeUpItem, staggerContainer, VIEWPORT } from '../lib/motion';
import { ArrowUpRightIcon, CheckIcon, TelegramIcon } from './Icons';

export function About() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-28"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerContainer}
        className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14"
      >
        <motion.div variants={fadeUpItem} className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
            {t.about.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            {t.about.title}
          </h2>

          <p className="mt-6 text-lg font-medium leading-relaxed text-[#E4E4EA] sm:text-xl">
            {t.about.lead}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            {t.about.body}
          </p>

          <div className="mt-10">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7D7D87]">
              {t.about.principlesTitle}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {t.about.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#141418] p-4 text-sm text-[#D4D4DC]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FD6F00]/15 text-[#FD6F00]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.aside variants={fadeUpItem} className="lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#141418] p-7 sm:p-9">
            <dl className="space-y-5 border-b border-white/10 pb-7">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                  {t.about.locationLabel}
                </dt>
                <dd className="mt-1.5 text-base font-medium text-[#F5F5F7]">
                  {t.about.locationValue}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                  {t.about.focusLabel}
                </dt>
                <dd className="mt-1.5 text-base font-medium text-[#F5F5F7]">
                  {t.about.focusValue}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#7D7D87]">
                  Telegram
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/tg inline-flex items-center gap-2 text-base font-semibold text-[#FD6F00] transition-colors duration-150 hover:text-[#FF821F] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{PROFILE.telegramHandle}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover/tg:translate-x-0.5 group-hover/tg:-translate-y-0.5" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-7">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7D7D87]">
                {t.about.stackTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#0B0B0D] px-3 py-1.5 font-mono text-xs text-[#D4D4DC]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
