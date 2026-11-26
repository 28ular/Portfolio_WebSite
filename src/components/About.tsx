import { CORE_STACK, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import { CheckIcon, TelegramIcon } from './Icons';

export function About() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
            {t.about.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            {t.about.title}
          </h2>

          <p className="mt-6 text-base font-medium leading-relaxed text-[#E4E4EA] sm:text-lg">
            {t.about.lead}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#A8A8B3]">
            {t.about.body}
          </p>

          <div className="mt-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A8A8B3]">
              {t.about.principlesTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {t.about.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-sm text-[#D4D4DC] sm:text-base">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FD6F00]/15 text-[#FD6F00]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 sm:p-8">
            <dl className="space-y-4 border-b border-white/[0.08] pb-6">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                  {t.about.locationLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-[#F5F5F7]">
                  {t.about.locationValue}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                  {t.about.focusLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-[#F5F5F7]">
                  {t.about.focusValue}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#8A8A96]">
                  Telegram
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#FD6F00] transition-colors duration-150 hover:text-[#FF8524] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{PROFILE.telegramHandle}</span>
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A8A8B3]">
                {t.about.stackTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#0E0E10] px-3 py-1.5 font-mono text-xs text-[#D4D4DC]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
