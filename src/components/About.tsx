import { CORE_STACK, PROFILE } from '../data/profile';
import { useLocale } from '../i18n/useLocale';
import { CheckIcon, TelegramIcon } from './Icons';

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-[42px]">
            {t.about.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-7 sm:p-9 lg:col-span-7">
            <p className="text-lg font-semibold leading-relaxed text-white sm:text-xl">
              {t.about.lead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-400">
              {t.about.body}
            </p>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-[#FD6F00]">
              {t.about.principlesTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {t.about.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-sm text-gray-300 sm:text-base">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FD6F00]/15 text-[#FD6F00]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-7 sm:p-9 lg:col-span-5">
            <dl className="space-y-4 border-b border-[#2A2A2A] pb-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {t.about.locationLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-white">
                  {t.about.locationValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {t.about.focusLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-white">
                  {t.about.focusValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Telegram
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-semibold text-[#FD6F00] transition-colors duration-200 hover:text-[#ff8524] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6F00]"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{PROFILE.telegramHandle}</span>
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {t.about.stackTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#2A2A2A] bg-[#121212] px-3 py-1.5 text-xs font-medium text-gray-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
