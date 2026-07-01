import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
import { Icon } from "../../lib/icons";

export default function CTASection({
  heading = "Ready to Build Momentum?",
  subtext = "Tell us about your equipment, brand, or campaign — we'll respond within one business day with next steps.",
  image,
}: {
  heading?: string;
  subtext?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-30" />
      {image && (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" loading="lazy" />
      )}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-volt/15 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-volt">
            <Icon name="rocket" size={13} /> Let's Get to Work
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">{heading}</h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-slate-light">{subtext}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contact" variant="volt">
              Start a Project
            </MagneticButton>
            <MagneticButton href="tel:14354141778" variant="outline">
              Call 435-414-1778
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
