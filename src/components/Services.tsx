import type { ComponentType, SVGProps } from 'react';
import { motion } from 'motion/react';
import type { Dictionary } from '../i18n/dictionary';
import { useLocale } from '../i18n/useLocale';
import { fadeUpItem, staggerContainer, VIEWPORT } from '../lib/motion';
import {
  CodeIcon,
  CpuIcon,
  LayersIcon,
  LayoutIcon,
  ShieldCheckIcon,
  ZapIcon,
} from './Icons';
import { SpotlightCard } from './SpotlightCard';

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
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={fadeUpItem}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FD6F00]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              {t.services.title}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:col-span-5 lg:col-start-8">
            {t.services.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {t.services.items.map((item) => {
            const Icon = SERVICE_ICONS[item.id];
            return (
              <SpotlightCard key={item.id} variants={fadeUpItem} className="p-7 sm:p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0D] text-[#FD6F00] transition-colors duration-200 group-hover:border-[#FD6F00]/40">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#F5F5F7]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
