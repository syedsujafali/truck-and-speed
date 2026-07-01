import { ReactNode, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../lib/icons";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  video,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  breadcrumb: string;
  children?: ReactNode;
}) {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (imgRef.current) {
        const y = Math.min(window.scrollY * 0.2, 100);
        imgRef.current.style.transform = `translateY(${y}px) scale(1.1)`;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-ink pt-40 pb-24">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-primary/25 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-volt/10 blur-[110px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <div>
          <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-widest text-slate-light">
            <Link to="/" className="hover:text-volt">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/80">{breadcrumb}</span>
          </div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-volt">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            {eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-light sm:text-lg">{description}</p>
          {children}
        </div>

        <div ref={imgRef} className="relative aspect-[4/3] overflow-hidden rounded-3xl will-change-transform lg:aspect-auto">
          {video ? (
            <video src={video} poster={image} autoPlay muted loop playsInline className="h-full w-full object-cover" />
          ) : (
            <img src={image} alt="" className="h-full w-full object-cover" loading="eager" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 backdrop-blur-sm">
            <Icon name="check-circle" size={14} className="text-volt" />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-white">Truck &amp; Speed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
