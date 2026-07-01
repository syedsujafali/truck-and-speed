import { useState } from "react";
import { Icon } from "../../lib/icons";

export type FAQItem = { q: string; a: string };

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={item.q}
          className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
            open === i ? "border-primary/40 bg-primary-light/40" : "border-line bg-white"
          }`}
        >
          <button
            data-cursor-hover
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6"
          >
            <span className="text-base font-semibold text-ink sm:text-lg">{item.q}</span>
            <span
              className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                open === i ? "rotate-180 bg-primary text-white" : "bg-mist text-ink"
              }`}
            >
              <Icon name="arrow-right" size={15} strokeWidth={2} className="rotate-90" />
            </span>
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-400 ease-in-out ${
              open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0">
              <p className="max-w-3xl px-6 pb-6 text-sm leading-relaxed text-slate sm:px-7 sm:text-base">{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
