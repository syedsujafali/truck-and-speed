import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import CTASection from "../components/ui/CTASection";
import { Icon } from "../lib/icons";
import { images } from "../data/media";
import { processSteps } from "../data/site";

const stepIcons = ["search", "compass", "video", "rocket", "bar-chart"];

export default function Process() {
  return (
    <Layout>
      <Seo
        title="Our Process | How Truck and Speed Builds Industrial Growth"
        description="Discover our five-step process — Discover, Strategize, Produce, Launch, and Optimize — for delivering industrial marketing, media, and representation results."
        path="/process"
        image={images.heroControlCenter}
      />

      <PageHero
        eyebrow="Our Process"
        title="A Disciplined Process for Undisciplined Markets"
        description="Industrial buying cycles are complex. Our five-phase process keeps every campaign, film, and representation engagement aligned to real business outcomes."
        image={images.heroControlCenter}
        breadcrumb="Process"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.number}
              className="card-lift group flex flex-col rounded-3xl border border-line bg-white p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-primary/20 transition-colors group-hover:text-primary/40">
                  {step.number}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-primary">
                  <Icon name={stepIcons[i]} size={19} />
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
          <Reveal>
            <img src={images.corpConferenceRoom} alt="Team reviewing industrial growth strategy" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
          </Reveal>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt">
              Why It Works
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Process Built Around Long Sales Cycles, Not Sprint Deadlines
            </h2>
            <p className="mt-6 text-slate-light">
              Most agencies apply a consumer marketing sprint to industrial products with 6-18 month sales
              cycles. Our process is built for that timeline — sequencing representation, media, and campaign
              activity so every phase compounds instead of competing for attention.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Weekly and monthly reporting tied to pipeline, not vanity metrics",
                "Dedicated production and account teams, not rotating freelancers",
                "Full transparency into budget, timeline, and deliverables",
              ].map((li) => (
                <li key={li} className="flex items-start gap-3 text-sm text-slate-light">
                  <Icon name="check-circle" size={17} className="mt-0.5 flex-shrink-0 text-volt" /> {li}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection heading="Start With a Discovery Call" subtext="We'll walk through the process, your goals, and timeline before any commitment is made." image={images.equipLoader} />
    </Layout>
  );
}
