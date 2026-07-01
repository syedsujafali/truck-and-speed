import { useState } from "react";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import CTASection from "../components/ui/CTASection";
import { Icon } from "../lib/icons";
import { images, videos } from "../data/media";

const categories = ["All", "Photography", "Videography", "Campaigns", "Representation"] as const;

const projects: { title: string; client: string; category: (typeof categories)[number]; image: string; video?: string }[] = [
  { title: "Summit Loader Launch Film", client: "Summit Heavy Equipment", category: "Videography", image: images.equipExcavatorSite, video: videos.restAreaAerial },
  { title: "Highline Fabrication Catalog", client: "Highline Fabrication", category: "Photography", image: images.factoryHighTech },
  { title: "Brannon Fleet Dealer Rollout", client: "Brannon Fleet Solutions", category: "Campaigns", image: images.truckMountain },
  { title: "Continental Ag Territory Expansion", client: "Continental Ag Machinery", category: "Representation", image: images.equipFrontLoader },
  { title: "Osgood Crane Jobsite Documentary", client: "Osgood Crane & Rigging", category: "Videography", image: images.crewGroupRecording, video: videos.industrialMachineCloseup },
  { title: "Freightliner Dealer Inventory Program", client: "Regional Freightliner Group", category: "Photography", image: images.truckOrangeFreightliner },
  { title: "Bulldozer Reveal Campaign", client: "Precision Earthworks", category: "Campaigns", image: images.equipSunsetBeach },
  { title: "Ironworks Facility Photography", client: "Ironworks Manufacturing", category: "Photography", image: images.factoryFloorCrates },
  { title: "National Parts Distributor Launch", client: "Aftermarket Parts Group", category: "Campaigns", image: images.aerialPort },
  { title: "Dealer Network Growth Program", client: "Multiple Manufacturers", category: "Representation", image: images.equipLoader },
  { title: "Drone Facility Overview Series", client: "Continental Ag Machinery", category: "Videography", image: images.aerialSilos, video: videos.freewayRural },
  { title: "Trade Show Booth Campaign", client: "Summit Heavy Equipment", category: "Campaigns", image: images.equipGravel },
];

export default function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [lightbox, setLightbox] = useState<(typeof projects)[number] | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Layout>
      <Seo
        title="Portfolio | Industrial Photography, Video & Campaign Work"
        description="Explore Truck and Speed's portfolio of industrial photography, videography, manufacturer representation, and heavy equipment marketing campaigns."
        path="/portfolio"
        image={images.equipExcavatorSite}
      />

      <PageHero
        eyebrow="Our Work"
        title="Proof, Not Promises"
        description="A curated look at the campaigns, films, and photography we've produced for manufacturers, dealers, and fleets across the country."
        image={images.equipSunsetBeach}
        breadcrumb="Portfolio"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <Reveal className="mb-12 flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c}
              data-cursor-hover
              onClick={() => setActive(c)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                active === c
                  ? "border-ink bg-ink text-white"
                  : "border-line text-slate hover:border-primary hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <button
              key={p.title}
              data-cursor-hover
              data-reveal
              onClick={() => setLightbox(p)}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl text-left"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-volt">{p.category}</p>
                <h3 className="mt-2 text-lg font-semibold leading-tight text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-light">{p.client}</p>
              </div>
              {p.video && (
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                  <Icon name="video" size={16} className="text-white" />
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-6 top-6 text-3xl text-white/70 hover:text-volt"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <div className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {lightbox.video ? (
              <video src={lightbox.video} controls autoPlay className="max-h-[80vh] w-full rounded-2xl" poster={lightbox.image} />
            ) : (
              <img src={lightbox.image} alt={lightbox.title} className="max-h-[80vh] w-full rounded-2xl object-contain" />
            )}
            <div className="mt-4 text-center">
              <h3 className="text-xl font-semibold text-white">{lightbox.title}</h3>
              <p className="text-slate-light">{lightbox.client}</p>
            </div>
          </div>
        </div>
      )}

      <CTASection heading="Let's Add Your Brand to This List" image={images.factoryFloorCrates} />
    </Layout>
  );
}
