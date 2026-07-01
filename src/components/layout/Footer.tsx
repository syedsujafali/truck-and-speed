import { Link } from "react-router-dom";
import { useState } from "react";
import { company, services, industries } from "../../data/site";
import { Icon } from "../../lib/icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/25 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 font-display text-sm font-bold text-volt">
                TS
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Truck<span className="text-primary">&amp;</span>Speed
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-light">
              Truck and Speed is a premium industrial partner delivering manufacturer representation, strategic
              consulting, and cinematic media production for equipment and heavy-industry brands that refuse to
              look ordinary.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { label: "Facebook", href: company.social.facebook, path: "M13 22v-8h3l1-4h-4V7.5C13 6.36 13.36 5.5 15 5.5h2v-4H14C10.5 1.5 9 3.5 9 6.5V10H6v4h3v8h4Z" },
                { label: "Instagram", href: company.social.instagram, path: "M12 8a4 4 0 100 8 4 4 0 000-8Zm0 6.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5ZM16.5 6a1 1 0 100 2 1 1 0 000-2Z" },
                { label: "LinkedIn", href: company.social.linkedin, path: "M4.5 3.5a2 2 0 100 4 2 2 0 000-4ZM3 9h3v12H3V9Zm6.5 0H12v1.7c.5-.9 1.9-1.9 3.9-1.9 4.2 0 5 2.7 5 6.3V21h-3v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-3V9Z" },
                { label: "YouTube", href: company.social.youtube, path: "M22 12s0-3.2-.4-4.7a2.9 2.9 0 00-2-2C17.9 5 12 5 12 5s-5.9 0-7.6.3a2.9 2.9 0 00-2 2C2 8.8 2 12 2 12s0 3.2.4 4.7a2.9 2.9 0 002 2C6.1 19 12 19 12 19s5.9 0 7.6-.3a2.9 2.9 0 002-2C22 15.2 22 12 22 12ZM10 15.5v-7l6 3.5-6 3.5Z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-volt hover:bg-volt hover:text-ink"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-volt">Services</h4>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="link-underline text-sm text-slate-light hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-volt">Company</h4>
            <ul className="mt-6 space-y-3">
              {[
                { label: "About Us", to: "/about" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Industries Served", to: "/industries-served" },
                { label: "Our Process", to: "/process" },
                { label: "Testimonials", to: "/testimonials" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-sm text-slate-light hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-volt">Industries</h4>
            <ul className="mt-4 space-y-2">
              {industries.slice(0, 3).map((i) => (
                <li key={i.name} className="text-sm text-slate-light">
                  {i.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-volt">Stay Connected</h4>
            <p className="mt-6 text-sm text-slate-light">
              Industrial marketing insight and launch case studies, delivered occasionally — never spam.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-volt">
                <Icon name="check-circle" size={16} /> You're on the list. Thank you.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex overflow-hidden rounded-full border border-white/15 bg-white/5 focus-within:border-volt">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full bg-transparent px-5 py-3 text-sm text-white placeholder:text-slate-light focus:outline-none"
                />
                <button
                  type="submit"
                  data-cursor-hover
                  className="flex items-center justify-center bg-volt px-4 text-ink transition-colors hover:bg-white"
                  aria-label="Subscribe"
                >
                  <Icon name="arrow-right" size={16} strokeWidth={2.2} />
                </button>
              </form>
            )}

            <div className="mt-8 space-y-3 text-sm text-slate-light">
              <a href={company.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Icon name="phone" size={15} /> {company.phone}
              </a>
              <p className="flex items-start gap-2">
                <Icon name="map-pin" size={15} className="mt-0.5 flex-shrink-0" />
                <span>
                  {company.address.line1}
                  <br />
                  {company.address.line2}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-light md:flex-row">
          <p>© {new Date().getFullYear()} Truck and Speed. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
