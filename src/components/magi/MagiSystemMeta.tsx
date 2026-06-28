import type { SystemMetaItem } from './types';

type MagiSystemMetaProps = {
  title: string;
  items: SystemMetaItem[];
  align?: 'left' | 'right';
  className?: string;
};

export const MagiSystemMeta = ({
  title,
  items,
  align = 'left',
  className = '',
}: MagiSystemMetaProps) => {
  const alignment = align === 'right' ? 'text-left lg:text-right' : 'text-left';

  return (
    <section className={`rounded-sm border border-[#D44922]/20 bg-black/52 p-3 ${alignment} ${className}`}>
      <p className="mb-3 text-[10px] tracking-[0.26em] text-[#ED8E54]/56 sm:text-xs">
        {title}
      </p>
      <div className="grid gap-3">
        {items.map((item) => (
          <div key={item.label} className="grid gap-1">
            <span className="text-[10px] tracking-[0.24em] text-[#ED8E54]/56 sm:text-xs">
              {item.label}
            </span>
            <span className="magi-title-font text-sm leading-snug tracking-[0.08em] text-[#ffd9c3]/88 sm:text-base">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
