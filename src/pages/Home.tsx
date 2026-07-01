import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import Reveal from "../components/ui/Reveal";
import Counter from "../components/ui/Counter";
import MagneticButton from "../components/ui/MagneticButton";
import CTASection from "../components/ui/CTASection";
import IconBadge from "../components/ui/IconBadge";
import { Icon } from "../lib/icons";
import { images, videos } from "../data/media";
import { services, industries, stats, testimonials } from "../data/site";
import { gsap } from "../lib/gsap";

const serviceIcons: Record<string, string> = {
  "/manufacturer-representation": "handshake",
  "/truck-and-van-upfitting": "truck",
  "/consulting-advisory": "compass",
  "/industrial-marketing": "target",
  "/professional-photography": "camera",
  "/professional-videography": "clapperboard",
  "/commercial-media-production": "tv",
  "/heavy-equipment-campaigns": "rocket",
};

const serviceDescriptions: Record<string, string> = {
  "/truck-and-van-upfitting": "Professional truck and van upfitting for fleet vehicles, service vans, utility trucks, and work-ready personal vehicles.",
  "/manufacturer-representation": "Supporting manufacturers with market access, fleet-facing equipment promotion, and customer connection strategies.",
  "/consulting-advisory": "Fleet planning, product strategy, and business development guidance for commercial vehicle operators and manufacturers.",
  "/industrial-marketing": "Demand generation campaigns built for industrial buyers, fleet operators, and equipment brands.",
  "/professional-photography": "Product, installation, and fleet photography for upfit brands, truck equipment manufacturers, and commercial operators.",
  "/professional-videography": "Cinematic installation videos, promotional media, and project storytelling for truck and fleet businesses.",
  "/commercial-media-production": "Full commercial and multi-platform media production for vehicle, fleet, and industrial brands.",
};

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-word]",
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(
        "[data-hero-sub]",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.9 }
      );
      gsap.fromTo(
        "[data-hero-cta]",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.1 }
      );
      gsap.fromTo(
        "[data-hero-panel]",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.6 }
      );
    }, heroTextRef);

    const onScroll = () => {
      const scrolled = window.scrollY;
      if (videoRef.current && scrolled < window.innerHeight) {
        videoRef.current.style.transform = `scale(${1 + scrolled * 0.0003})`;
      }
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTestimonialIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <Layout>
      <Seo
        title="Truck & Van Upfitting Center for Commercial Fleets and Work Vehicles"
        description="Truck and Speed is a professional truck and van upfitting center delivering premium fleet upfitting, commercial vehicle customization, accessory installation, and complementary consulting and media services."
        path="/"
        image={images.heroNightHighway}
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Truck and Speed",
          url: "https://www.truckandspeed.com",
          telephone: "435-414-1778",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1141 E 540 N #1",
            addressLocality: "St. George",
            addressRegion: "UT",
            postalCode: "84770",
            addressCountry: "US",
          },
        }}
      />

      {/* HERO — split layout: bold editorial type left, live stat panel right */}
      <section className="relative min-h-screen w-full overflow-hidden bg-ink pt-32 pb-16">
        <video
          ref={videoRef}
          className="absolute inset-0 hidden h-full w-full object-cover opacity-55 sm:block"
          preload="auto"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={videos.truckstopAerial} type="video/mp4" />
        </video>
        <img
          src={images.heroNightHighway}
          alt="Semi truck speeding down a highway at night with light trails"
          className="absolute inset-0 h-full w-full object-cover opacity-55 sm:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/20 to-ink/70" />
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-primary/30 blur-[140px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-volt/10 blur-[120px]" />

        <div ref={heroTextRef} className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-16 px-6 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:pt-16">
          <div>
            <p data-hero-sub className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-volt">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-volt" />
              Truck &amp; Van Upfitting Center
            </p>
            <h1 className="max-w-3xl overflow-hidden text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              <span className="mask-reveal">
                <span data-hero-word className="inline-block">
                  Professional
                </span>
              </span>
              <span className="mask-reveal">
                <span data-hero-word className="inline-block text-gradient">
                  Truck &amp; Van
                </span>
              </span>
              <span className="mask-reveal">
                <span data-hero-word className="inline-block">
                  Upfitting
                </span>
              </span>
              <span className="mask-reveal">
                <span data-hero-word className="inline-block">
                  Solutions Built for Work.
                </span>
              </span>
            </h1>
            <p data-hero-sub className="mt-8 max-w-2xl text-base leading-relaxed text-slate-light sm:text-lg">
              From fleet vans and service trucks to utility vehicles and personal work rigs, we deliver premium vehicle upfitting, accessory installation, and commercial fleet customization designed for performance.
            </p>
            <div data-hero-cta className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton to="/contact" variant="volt">
                Request a Quote
              </MagneticButton>
              <MagneticButton to="/truck-and-van-upfitting" variant="outline">
                View Our Projects
              </MagneticButton>
            </div>
          </div>

        </div>

        <button
          onClick={() => window.scrollTo({ top: window.innerHeight - 40, behavior: "smooth" })}
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-slate-light"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative h-12 w-[1px] overflow-hidden bg-white/15">
            <span className="absolute left-0 top-0 h-1/2 w-full animate-bounce bg-volt" />
          </span>
        </button>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-line bg-mist py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-12">
              {[
                "Truck & Van Upfitting",
                "Fleet Vehicle Customization",
                "Commercial Vehicle Accessories",
                "Manufacturer Representation",
                "Consulting & Advisory",
                "Industrial Photography",
                "Commercial Videography",
                "Industrial Marketing",
              ].map((t) => (
                <span key={t} className="flex items-center gap-4 text-sm font-semibold uppercase tracking-widest text-slate">
                  {t} <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* INTRO / ABOUT TEASER */}
      <section className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Who We Are
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
              A Professional Upfitting Center for Fleet Vehicles, Work Trucks, and Service Vans
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate">
              Truck and Speed is the destination for premium commercial vehicle customization, fleet upfitting, and professional accessory installation. We build organized, durable, work-ready vehicles for contractors, municipalities, utility teams, delivery operations, and commercial fleets.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Our team combines installation expertise with manufacturer representation, consulting, and media production so every build is supported by product knowledge, real-world planning, and professional execution.
            </p>
            <div className="mt-10">
              <MagneticButton to="/truck-and-van-upfitting" variant="outline-dark">
                Explore Upfitting Services
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-4">
            <img src={images.truckOrangeFreightliner} alt="Commercial truck with premium work-ready upfitting" className="col-span-2 h-64 w-full rounded-3xl object-cover sm:h-80" loading="lazy" />
            <img src={images.portraitManTruck} alt="Professional installation work on a utility truck" className="h-40 w-full rounded-3xl object-cover sm:h-52" loading="lazy" />
            <img src={images.equipLoader} alt="Heavy-duty work vehicle setup for industrial use" className="h-40 w-full rounded-3xl object-cover sm:h-52" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="relative overflow-hidden bg-ink py-20">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:px-12">
          {stats.map((s) => (
            <Reveal key={s.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-volt sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest text-slate-light">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES — bento grid */}
      <section className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            What We Do
          </p>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Premium Truck &amp; Van Upfitting, Backed by Industry Expertise
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              data-cursor-hover
              data-reveal
              className="card-lift group relative flex flex-col justify-between gap-10 rounded-3xl border border-line bg-white p-9"
            >
              <div className="flex items-center justify-between">
                <IconBadge name={serviceIcons[s.to]} variant="light" />
                <Icon
                  name="arrow-right"
                  size={20}
                  strokeWidth={2}
                  className="text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">{s.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{serviceDescriptions[s.to]}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn More
                  <Icon name="arrow-right" size={16} strokeWidth={2} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED VIDEO / CINEMATIC BREAK */}
      <section className="relative flex h-[70vh] min-h-[520px] items-center overflow-hidden bg-ink">
        <video className="absolute inset-0 h-full w-full object-cover opacity-55" autoPlay muted loop playsInline poster={images.factoryHighTech}>
          <source src={videos.industrialMachineCloseup} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/40 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt">
              Media That Moves Product
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              We Don't Just Photograph Equipment. We Sell It.
            </h2>
            <p className="mt-6 text-slate-light">
              Every production is built to shorten the sales cycle — from first impression to signed purchase order.
            </p>
            <div className="mt-8">
              <MagneticButton to="/commercial-media-production" variant="volt">
                Explore Media Production
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-mist py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Industries Served
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
              Trusted Across Heavy Industry
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i, idx) => (
              <div
                key={i.name}
                data-reveal
                className="card-lift rounded-3xl border border-line bg-white p-8"
              >
                <span className="font-display text-sm font-semibold text-primary/50">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{i.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{i.blurb}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <MagneticButton to="/industries-served" variant="outline-dark">
              See All Industries
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden bg-ink py-28">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[140px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-12">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-volt">
            Client Results
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">What Our Partners Say</h2>

          <div className="relative mt-14 min-h-[220px]">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === testimonialIndex ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <p className="text-xl font-medium leading-relaxed text-white sm:text-2xl">"{t.quote}"</p>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <img src={t.image} alt={t.name} className="h-14 w-14 rounded-full object-cover" loading="lazy" />
                  <div className="text-left">
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-slate-light">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setTestimonialIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === testimonialIndex ? "w-8 bg-volt" : "w-2 bg-white/25"
                }`}
              />
            ))}
          </div>
          <div className="mt-10">
            <MagneticButton to="/testimonials" variant="outline">
              Read More Testimonials
            </MagneticButton>
          </div>
        </div>
      </section>

      <CTASection image={images.utahRedRockDusk} />
    </Layout>
  );
}
