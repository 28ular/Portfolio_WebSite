const MARQUEE_ITEMS: readonly string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Telegram Mini Apps',
  'Full-Stack',
  'UI Engineering',
];

function MarqueeTrack({ hidden = false }: { readonly hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[0, 1].map((pass) => (
        <div key={pass} className="flex shrink-0 items-center">
          {MARQUEE_ITEMS.map((item) => (
            <span key={`${pass}-${item}`} className="inline-flex items-center">
              <span className="px-6 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#D4D4DC] sm:px-8 sm:text-sm">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#FD6F00]">
                •
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-label="Core technologies and focus areas"
      className="marquee-shell w-full overflow-hidden border-y border-white/10 bg-[#101014] py-4 sm:py-5"
    >
      <div className="marquee-track flex w-max">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
