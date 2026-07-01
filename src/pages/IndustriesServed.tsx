import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import CTASection from "../components/ui/CTASection";
import { Icon } from "../lib/icons";
import { images } from "../data/media";

const industryDetail = [
  {
    name: "Trucking & Fleet",
    image: images.truckMotionBlur,
    desc: "Class 8 trucks, trailers, fleet upfitters, and logistics providers rely on us for dealer representation, fleet marketing, and photography that captures equipment on the road, not just in a lot.",
  },
  {
    name: "Construction Equipment",
    image: images.equipExcavatorSite,
    desc: "Excavators, loaders, dozers, and cranes are best sold in motion. We produce jobsite content and manage dealer channels for construction equipment manufacturers nationwide.",
  },
  {
    name: "Agriculture",
    image: images.equipFrontLoader,
    desc: "Tractors, implements, irrigation, and precision ag technology brands trust us to represent complex product lines to a technically demanding dealer and grower audience.",
  },
  {
    name: "Oil, Gas & Energy",
    image: images.aerialIndustrialTown,
    desc: "Drilling, midstream equipment, and industrial energy suppliers need marketing and media that respects safety, compliance, and the scale of the operations involved.",
  },
  {
    name: "Manufacturing",
    image: images.factoryHighTech,
    desc: "Fabricators, OEMs, and industrial component producers use our facility photography, video, and marketing to reach specifiers and procurement teams.",
  },
  {
    name: "Global Logistics & Ports",
    image: images.portContainersAerial,
    desc: "Freight forwarders, port operators, and distribution networks rely on our media and consulting to communicate scale, speed, and reliability to enterprise clients.",
  },
];

export default function IndustriesServed() {
  return (
    <Layout>
      <Seo
        title="Industries Served | Industrial & Heavy Equipment Sectors"
        description="Truck and Speed serves trucking, construction equipment, agriculture, oil and gas, manufacturing, and global logistics brands with representation, marketing, and media."
        path="/industries-served"
        image={images.aerialIndustrialTown}
      />

      <PageHero
        eyebrow="Industries Served"
        title="Deep Roots Across Heavy Industry"
        description="We don't dabble across every vertical — we specialize in the industries that build, move, and power the physical world."
        image={images.portFremantleAerial}
        breadcrumb="Industries Served"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industryDetail.map((ind, i) => (
            <Reveal key={ind.name} className="card-lift group overflow-hidden rounded-3xl border border-line bg-white">
              <div className="relative h-52 overflow-hidden">
                <img src={ind.image} alt={ind.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 font-display text-sm font-semibold text-white backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-7">
                <h2 className="text-xl font-semibold text-ink">{ind.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate">{ind.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Icon name="globe" size={13} /> Don't See Your Industry?
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
              If It Involves Heavy Equipment, We've Likely Worked in Your Space
            </h2>
            <p className="mt-5 text-slate">
              From fleet operators to global logistics networks, our team has produced media and driven growth
              across nearly every corner of heavy industry.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection heading="Let's Talk About Your Industry" image={images.equipExcavatorSite} />
    </Layout>
  );
}
