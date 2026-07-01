import Layout from "./layout/Layout";
import Seo from "./Seo";
import PageHero from "./ui/PageHero";
import Reveal from "./ui/Reveal";
import FAQAccordion, { FAQItem } from "./ui/FAQAccordion";
import CTASection from "./ui/CTASection";
import MagneticButton from "./ui/MagneticButton";
import IconBadge from "./ui/IconBadge";
import { Icon } from "../lib/icons";
import { Link } from "react-router-dom";

export type ServicePageData = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  heroVideo?: string;
  stats: { value: string; label: string }[];
  introEyebrow: string;
  introHeading: string;
  introParagraphs: string[];
  introImage: string;
  introHighlights: string[];
  features: { title: string; description: string; icon: string }[];
  videoUrl: string;
  videoPoster: string;
  videoHeading: string;
  videoText: string;
  gallery: { src: string; caption: string }[];
  processHeading: string;
  processIntro: string;
  faqs: FAQItem[];
  relatedServices: { label: string; to: string }[];
  ctaHeading: string;
  ctaSubtext: string;
  ctaImage: string;
};

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <Layout>
      <Seo
        title={data.metaTitle}
        description={data.metaDescription}
        path={`/${data.slug}`}
        image={data.heroImage}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: data.heroTitle,
          provider: {
            "@type": "Organization",
            name: "Truck and Speed",
            telephone: "435-414-1778",
            address: {
              "@type": "PostalAddress",
              streetAddress: "1141 E 540 N #1",
              addressLocality: "St. George",
              addressRegion: "UT",
              postalCode: "84770",
            },
          },
          description: data.metaDescription,
        }}
      />

      <PageHero
        eyebrow={data.eyebrow}
        title={data.heroTitle}
        description={data.heroDescription}
        image={data.heroImage}
        video={data.heroVideo}
        breadcrumb={data.eyebrow}
      >
        <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6">
          {data.stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-2xl font-semibold text-volt sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-slate-light">{s.label}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Intro */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
              <img src={data.introImage} alt={data.introHeading} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink/5" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-ink px-6 py-4 shadow-xl sm:block">
              <p className="font-display text-lg font-semibold text-white">Truck &amp; Speed</p>
              <p className="text-[11px] uppercase tracking-widest text-volt">Certified Industrial Partner</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {data.introEyebrow}
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl">{data.introHeading}</h2>
            {data.introParagraphs.map((p) => (
              <p key={p} className="mt-5 text-base leading-relaxed text-slate">
                {p}
              </p>
            ))}
            <ul className="mt-8 space-y-3">
              {data.introHighlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-ink">
                  <Icon name="check-circle" size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What's Included
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">Capabilities &amp; Deliverables</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((f) => (
              <div
                key={f.title}
                data-reveal
                className="card-lift group rounded-3xl border border-line bg-white p-8"
              >
                <IconBadge name={f.icon} variant="light" />
                <h3 className="mt-6 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="relative overflow-hidden bg-ink py-24">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt">
              See It In Motion
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{data.videoHeading}</h2>
            <p className="mt-6 text-base leading-relaxed text-slate-light">{data.videoText}</p>
            <div className="mt-8">
              <MagneticButton to="/portfolio" variant="outline">
                View Full Portfolio
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
            <video
              className="h-full w-full object-cover"
              src={data.videoUrl}
              poster={data.videoPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {data.processHeading}
          </p>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">Recent Work</h2>
          <p className="mt-4 text-slate">{data.processIntro}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {data.gallery.map((g, idx) => (
            <div
              key={g.caption + idx}
              data-reveal
              className={`group relative overflow-hidden rounded-2xl ${idx === 0 ? "col-span-2 row-span-2 sm:col-span-2" : ""}`}
            >
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className="h-full max-h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-xs font-semibold uppercase tracking-wide text-white">{g.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <Reveal className="mb-14 text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              FAQ
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">Common Questions</h2>
          </Reveal>
          <Reveal>
            <FAQAccordion items={data.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">Explore Related Services</h2>
          <Link to="/manufacturer-representation" className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            View All Services <Icon name="arrow-right" size={16} strokeWidth={2} />
          </Link>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {data.relatedServices.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              data-cursor-hover
              data-reveal
              className="group flex items-center justify-between rounded-2xl border border-line px-6 py-5 transition-colors hover:border-primary hover:bg-ink"
            >
              <span className="text-sm font-semibold text-ink group-hover:text-white">{r.label}</span>
              <Icon
                name="arrow-right"
                size={18}
                strokeWidth={2}
                className="text-primary transition-transform group-hover:translate-x-1 group-hover:text-volt"
              />
            </Link>
          ))}
        </div>
      </section>

      <CTASection heading={data.ctaHeading} subtext={data.ctaSubtext} image={data.ctaImage} />
    </Layout>
  );
}
