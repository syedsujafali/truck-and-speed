import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import Counter from "../components/ui/Counter";
import CTASection from "../components/ui/CTASection";
import MagneticButton from "../components/ui/MagneticButton";
import IconBadge from "../components/ui/IconBadge";
import { images } from "../data/media";
import { stats } from "../data/site";

const values = [
  { title: "Industrial Fluency", desc: "We speak duty cycles, spec sheets, and dealer margins — not marketing jargon.", icon: "settings" },
  { title: "On-Site Craft", desc: "Every campaign is built from real facilities and real jobsites, never stock imagery.", icon: "map-pin" },
  { title: "Relentless Precision", desc: "From color grading to contract terms, details are never an afterthought.", icon: "target" },
  { title: "Partnership Over Projects", desc: "We measure success in years of growth, not single deliverables.", icon: "handshake" },
];

const timeline = [
  { year: "2013", text: "Founded in St. George, Utah, representing a single regional equipment dealer." },
  { year: "2016", text: "Expanded into full industrial marketing and photography services for manufacturers." },
  { year: "2019", text: "Launched dedicated video and commercial media production division." },
  { year: "2022", text: "Reached 150+ active manufacturer representation and marketing partnerships." },
  { year: "2025", text: "Now serving equipment, fleet, and industrial brands across 34 states." },
];

const team = [
  { name: "J. Holt Bradshaw", role: "Founder & Managing Partner", image: images.portraitBW },
  { name: "Casey Monroe", role: "Director of Manufacturer Relations", image: images.portraitMechanicWoman },
  { name: "Derek Falls", role: "Head of Production", image: images.portraitManTruck },
  { name: "Amara Cole", role: "Director of Industrial Marketing", image: images.portraitMechanicSparks },
];

export default function About() {
  return (
    <Layout>
      <Seo
        title="About Truck and Speed | Industrial Representation & Media Partner"
        description="Learn about Truck and Speed — an industrial representation, consulting, and media production company based in St. George, Utah, serving equipment brands nationwide."
        path="/about"
        image={images.heroManufacturerRep}
      />

      <PageHero
        eyebrow="About Us"
        title="Built By People Who Understand Iron"
        description="Truck and Speed is an industrial representation and media company founded on one belief: heavy equipment brands deserve marketing and business partners who actually understand their industry."
        image={images.utahZionDrive}
        breadcrumb="About"
      />

      {/* Story */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Our Story
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              From a Single Dealer Relationship to a National Industrial Partner
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate">
              Truck and Speed began as a manufacturer representation practice for a single regional equipment
              dealer in southern Utah. As we built dealer networks and territory strategy, it became clear that
              most industrial brands were being underserved by generic marketing agencies with no understanding
              of duty cycles, buying committees, or dealer economics.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Today, we operate as a full-service industrial partner — combining representation, consulting,
              and cinematic media production for manufacturers, dealers, and fleets nationwide. Every service we
              offer exists because an equipment brand asked for it first.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-semibold text-primary">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-slate">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative">
            <img src={images.heroManufacturerRep} alt="Heavy equipment dealership lot with southern Utah red rock mountains" className="aspect-[4/5] w-full rounded-3xl object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt">
              What Drives Us
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Our Core Values</h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} data-reveal className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-primary/50">
                <IconBadge name={v.icon} variant="outline-dark" />
                <h3 className="mt-6 text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Our Journey
          </p>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">More Than a Decade of Growth</h2>
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-5">
          {timeline.map((t) => (
            <div key={t.year} data-reveal className="card-lift rounded-3xl border border-line bg-white p-6">
              <p className="font-display text-2xl font-semibold text-primary">{t.year}</p>
              <div className="mt-3 h-1 w-8 rounded-full bg-volt" />
              <p className="mt-4 text-sm leading-relaxed text-slate">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Leadership
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">The Team Behind the Work</h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} data-reveal className="group text-center">
                <div className="mx-auto aspect-[3/4] w-full overflow-hidden rounded-3xl">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{m.name}</h3>
                <p className="mt-1 text-sm text-slate">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <Reveal className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-line bg-white p-10 text-center lg:flex-row lg:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-ink">See Our Work in Action</h3>
            <p className="mt-2 max-w-xl text-slate">Browse the campaigns, films, and photography behind our client partnerships.</p>
          </div>
          <MagneticButton to="/portfolio" variant="primary">
            View Portfolio
          </MagneticButton>
        </Reveal>
      </section>

      <CTASection image={images.utahBryceDusk} />
    </Layout>
  );
}
