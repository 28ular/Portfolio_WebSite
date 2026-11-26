import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

interface SpotlightCardProps extends HTMLMotionProps<'article'> {
  readonly children: ReactNode;
}

export function SpotlightCard({
  children,
  className = '',
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition-colors duration-200 hover:border-[#FD6F00]/45 ${className}`}
      {...rest}
    >
      <div aria-hidden="true" className="spotlight-overlay pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.article>
  );
}
