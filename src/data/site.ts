export const company = {
  name: "Truck and Speed",
  tagline: "Professional Truck & Van Upfitting Center",
  phone: "435-414-1778",
  phoneHref: "tel:14354141778",
  email: "info@truckandspeed.com",
  address: {
    line1: "1141 E 540 N #1",
    line2: "St. George, UT 84770",
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
};

export type NavItem = { label: string; to: string };

export const services: NavItem[] = [
  { label: "Truck & Van Upfitting", to: "/truck-and-van-upfitting" },
  { label: "Manufacturer Representation", to: "/manufacturer-representation" },
  { label: "Consulting & Advisory", to: "/consulting-advisory" },
  { label: "Industrial Photography", to: "/professional-photography" },
  { label: "Commercial Videography", to: "/professional-videography" },
  { label: "Industrial Marketing", to: "/industrial-marketing" },
  { label: "Commercial Media Production", to: "/commercial-media-production" },
  { label: "Heavy Equipment Campaigns", to: "/heavy-equipment-campaigns" },
];

export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/truck-and-van-upfitting" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Industries", to: "/industries-served" },
  { label: "Process", to: "/process" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

export const industries: { name: string; blurb: string }[] = [
  { name: "Trucking & Fleet", blurb: "Class 8 trucks, trailers, fleet upfitters and logistics providers." },
  { name: "Construction Equipment", blurb: "Excavators, loaders, dozers, cranes and jobsite machinery brands." },
  { name: "Agriculture", blurb: "Tractors, implements, irrigation and precision ag technology." },
  { name: "Oil, Gas & Energy", blurb: "Drilling, midstream equipment and industrial energy suppliers." },
  { name: "Manufacturing", blurb: "Fabricators, OEMs and industrial component producers." },
  { name: "Aftermarket Parts", blurb: "Performance parts, upfit accessories and component suppliers." },
];

export const testimonials = [
  {
    name: "Marcus Reyes",
    title: "VP of Sales, Highline Fabrication",
    quote:
      "Truck and Speed rebuilt our entire go-to-market motion. Within two quarters our dealer network doubled and our media finally looked like the equipment we build.",
    image: "https://images.pexels.com/photos/9816965/pexels-photo-9816965.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
  },
  {
    name: "Dana Whitfield",
    title: "Marketing Director, Summit Heavy Equipment",
    quote:
      "The launch film they produced for our new loader line is still our top-performing asset eighteen months later. Cinematic, technical, and on-brand.",
    image: "https://images.pexels.com/photos/7018505/pexels-photo-7018505.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
  },
  {
    name: "Cole Brannon",
    title: "Owner, Brannon Fleet Solutions",
    quote:
      "They understand the industrial buyer. No fluff, no generic agency talk — just sharp strategy and photography that actually sells iron.",
    image: "https://images.pexels.com/photos/7541351/pexels-photo-7541351.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
  },
  {
    name: "Priya Anand",
    title: "GM, Continental Ag Machinery",
    quote:
      "Manufacturer representation through Truck and Speed opened dealer relationships that took us years to chase on our own. True partners, not vendors.",
    image: "https://images.pexels.com/photos/7433860/pexels-photo-7433860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
  },
  {
    name: "Trent Osgood",
    title: "Director of Operations, Osgood Crane & Rigging",
    quote:
      "Every deliverable, from drone footage to trade show creative, was on time and built around how our crews actually work in the field.",
    image: "https://images.pexels.com/photos/32480717/pexels-photo-32480717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We embed with your team, walk your facility, and study your equipment, buyers, and competitive landscape before a single asset is planned.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We build a channel, media, and representation roadmap tied to measurable business outcomes — not vanity metrics.",
  },
  {
    number: "03",
    title: "Produce",
    description:
      "Photography, film, and campaign assets are captured on location, at your facility or jobsite, with full production crews and equipment.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We deploy across dealer networks, digital channels, trade events, and sales enablement tools in a coordinated go-to-market push.",
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "Performance is tracked against pipeline and revenue signals, with iterative refinement across every active channel.",
  },
];

export const stats = [
  { value: 250, suffix: "+", label: "Vehicle Upfits Completed" },
  { value: 12, suffix: " yrs", label: "Installation Experience" },
  { value: 24, suffix: "/7", label: "Fleet Support" },
  { value: 100, suffix: "%", label: "Custom Installations" },
];
