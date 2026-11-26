import type { ComponentType, SVGProps } from 'react';
import type { Dictionary } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import {
  CodeIcon,
  CpuIcon,
  LayersIcon,
  LayoutIcon,
  ShieldCheckIcon,
  ZapIcon,
} from './Icons';

type ServiceId = Dictionary['services']['items'][number]['id'];

const SERVICE_ICONS: Readonly<Record<ServiceId, ComponentType<SVGProps<SVGSVGElement>>>> = {
  frontend: LayoutIcon,
  react: LayersIcon,
  ui: CodeIcon,
  js: CpuIcon,
  ts: ShieldCheckIcon,
  perf: ZapIcon,
};

export function Services() {
  const { t } = useLocale();

  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8A8B3] sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item) => {
            const Icon = SERVICE_ICONS[item.id];
            return (
              <article
                key={item.id}
                className="group rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 transition-colors duration-200 hover:border-[#FD6F00]/50 sm:p-8"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FD6F00]/20 bg-[#FD6F00]/10 text-[#FD6F00] transition-colors duration-200 group-hover:bg-[#FD6F00]/15">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#F5F5F7]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B3] sm:text-base">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
