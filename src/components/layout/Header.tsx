import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, mainNav, services } from "../../data/site";
import { Icon } from "../../lib/icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled || open ? "bg-white/90 py-3 shadow-[0_1px_0_0_rgba(10,14,26,0.06)] backdrop-blur-xl" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <Link to="/" data-cursor-hover className="group flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-ink font-display text-sm font-bold text-volt transition-transform duration-300 group-hover:scale-105`}
          >
            TS
          </span>
          <span className={`font-display text-lg font-semibold tracking-tight ${scrolled || open ? "text-ink" : "text-white"}`}>
            Truck<span className="text-primary">&amp;</span>Speed
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border px-2 py-1.5 lg:flex" style={{ borderColor: scrolled || open ? "rgba(10,14,26,0.08)" : "rgba(255,255,255,0.15)" }}>
          {mainNav.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  data-cursor-hover
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    scrolled || open ? "text-ink hover:bg-mist" : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  Services
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <div
                  className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 transition-all duration-300 ${
                    servicesOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-ink/10">
                    {services.map((s) => (
                      <Link
                        key={s.to}
                        to={s.to}
                        data-cursor-hover
                        className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-primary-light hover:text-primary"
                      >
                        {s.label}
                        <Icon name="arrow-right" size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                data-cursor-hover
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? scrolled || open
                        ? "bg-ink text-white"
                        : "bg-white/15 text-white"
                      : scrolled || open
                      ? "text-ink hover:bg-mist"
                      : "text-white/90 hover:bg-white/10"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={company.phoneHref}
            data-cursor-hover
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${scrolled || open ? "text-ink hover:text-primary" : "text-white hover:text-volt"}`}
          >
            <Icon name="phone" size={16} />
            {company.phone}
          </a>
          <Link
            to="/contact"
            data-cursor-hover
            className="rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-ink"
          >
            Get a Proposal
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`h-0.5 w-7 rounded-full transition-all ${open ? "translate-y-2 rotate-45 bg-ink" : scrolled ? "bg-ink" : "bg-white"}`} />
          <span className={`h-0.5 w-7 rounded-full transition-all ${open ? "opacity-0" : scrolled ? "bg-ink" : "bg-white"}`} />
          <span className={`h-0.5 w-7 rounded-full transition-all ${open ? "-translate-y-2 -rotate-45 bg-ink" : scrolled ? "bg-ink" : "bg-white"}`} />
        </button>
      </div>

      <div
        className={`overflow-hidden bg-white transition-all duration-500 lg:hidden ${
          open ? "max-h-[900px] border-t border-line" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-6">
          {mainNav.map((item) => (
            <Link key={item.to} to={item.to} className="border-b border-line py-3 text-base font-medium text-ink">
              {item.label}
            </Link>
          ))}
          {services.map((s) => (
            <Link key={s.to} to={s.to} className="py-2 pl-4 text-sm text-slate">
              {s.label}
            </Link>
          ))}
          <a href={company.phoneHref} className="mt-4 flex items-center gap-2 text-base font-semibold text-primary">
            <Icon name="phone" size={16} />
            {company.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
