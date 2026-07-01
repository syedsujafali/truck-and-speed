import { useState, ChangeEvent, FormEvent } from "react";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import FAQAccordion from "../components/ui/FAQAccordion";
import MagneticButton from "../components/ui/MagneticButton";
import IconBadge from "../components/ui/IconBadge";
import { Icon } from "../lib/icons";
import { images } from "../data/media";
import { company, services } from "../data/site";

const faqs = [
  { q: "How quickly will you respond to my inquiry?", a: "We respond to all new inquiries within one business day, and often much sooner during business hours." },
  { q: "Do you work with companies outside of Utah?", a: "Yes, we serve manufacturers, dealers, and fleet operators nationwide, with production teams that travel to your facility or jobsite." },
  { q: "What information should I include in my message?", a: "Let us know your industry, the service you're interested in, and any timeline or launch dates — it helps us prepare for our first conversation." },
  { q: "Can we schedule an in-person facility visit?", a: "Absolutely. Many engagements begin with an on-site visit to your facility, dealer lot, or jobsite as part of our discovery process." },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", message: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <Seo
        title="Contact Us | Truck and Speed Industrial Representation & Media"
        description="Contact Truck and Speed for manufacturer representation, consulting, industrial marketing, and media production. Call 435-414-1778 or visit us in St. George, UT."
        path="/contact"
        image={images.equipExcavatorSite}
        schema={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Truck and Speed",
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

      <PageHero
        eyebrow="Contact"
        title="Let's Build Your Next Campaign"
        description="Tell us about your equipment, brand, or launch timeline. Our team responds within one business day with clear next steps."
        image={images.heroControlCenter}
        breadcrumb="Contact"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Get in Touch
            </p>
            <h2 className="text-3xl font-semibold text-ink">Contact Information</h2>

            <div className="mt-8 space-y-7">
              <div className="flex gap-4">
                <IconBadge name="phone" variant="dark" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate">Phone</p>
                  <a href={company.phoneHref} className="mt-1 block text-lg font-semibold text-ink hover:text-primary">
                    {company.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <IconBadge name="mail" variant="dark" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate">Email</p>
                  <a href={`mailto:${company.email}`} className="mt-1 block text-lg font-semibold text-ink hover:text-primary">
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <IconBadge name="map-pin" variant="dark" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate">Studio &amp; Office</p>
                  <p className="mt-1 text-lg font-semibold text-ink">{company.address.line1}</p>
                  <p className="text-lg font-semibold text-ink">{company.address.line2}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <IconBadge name="clock" variant="dark" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate">Business Hours</p>
                  <p className="mt-1 text-ink">Mon – Fri: 8:00 AM – 5:00 PM MT</p>
                  <p className="text-ink">Sat – Sun: By Appointment</p>
                </div>
              </div>
            </div>

            <div className="mt-10 aspect-video w-full overflow-hidden rounded-3xl border border-line">
              <iframe
                title="Truck and Speed location map"
                src="https://www.google.com/maps?q=1141+E+540+N+%231,+St.+George,+UT+84770&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl border border-line bg-white p-8 sm:p-12">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
                    <Icon name="check-circle" size={30} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-ink">Message Sent</h3>
                  <p className="mt-3 max-w-sm text-slate">
                    Thanks for reaching out — a member of our team will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.to} value={s.label}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-xl border border-line bg-mist px-4 py-3 text-ink focus:border-primary focus:outline-none"
                    />
                  </div>

                  <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                    Send Message
                  </MagneticButton>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <Reveal className="mb-14 text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              FAQ
            </p>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">Before You Reach Out</h2>
          </Reveal>
          <Reveal>
            <FAQAccordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
