import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import CTASection from "../components/ui/CTASection";
import { Icon } from "../lib/icons";
import { images } from "../data/media";
import { testimonials } from "../data/site";

export default function Testimonials() {
  return (
    <Layout>
      <Seo
        title="Client Testimonials | Industrial Manufacturer Success Stories"
        description="Read testimonials from manufacturers, dealers, and fleet operators who partnered with Truck and Speed for representation, marketing, and media production."
        path="/testimonials"
        image={images.bizStaff}
      />

      <PageHero
        eyebrow="Testimonials"
        title="Results, In Their Words"
        description="Manufacturers, dealers, and fleet operators share what it's like to build growth with Truck and Speed."
        image={images.corpGlassOffice}
        breadcrumb="Testimonials"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal
              key={t.name}
              className="card-lift flex flex-col justify-between rounded-3xl border border-line bg-white p-8 sm:p-10"
            >
              <div>
                <div className="mb-5 flex gap-1 text-volt">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-ink">"{t.quote}"</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <img src={t.image} alt={t.name} className="h-14 w-14 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-slate">{t.title}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              By the Numbers
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">Why Clients Stay With Us</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { stat: "97%", label: "Client Retention Rate", icon: "handshake" },
              { stat: "4.9/5", label: "Average Client Rating", icon: "trophy" },
              { stat: "12 yrs", label: "Average Partner Relationship", icon: "clock" },
            ].map((s) => (
              <div key={s.label} data-reveal className="card-lift rounded-3xl border border-line bg-white p-10 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary">
                  <Icon name={s.icon} size={20} />
                </span>
                <p className="mt-5 font-display text-4xl font-semibold text-ink">{s.stat}</p>
                <p className="mt-2 text-sm uppercase tracking-widest text-slate">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection heading="Become Our Next Success Story" image={images.equipSunsetClose} />
    </Layout>
  );
}
