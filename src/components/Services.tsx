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
    <section id="services" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-[42px]">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-400 sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item) => {
            const Icon = SERVICE_ICONS[item.id];
            return (
              <article
                key={item.id}
                className="flex flex-col items-center rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6F00]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FD6F00]/10 text-[#FD6F00]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#FD6F00] sm:text-[22px]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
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
