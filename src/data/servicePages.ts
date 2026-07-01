import { ServicePageData } from "../components/ServicePageTemplate";
import { images, videos } from "./media";

export const manufacturerRepresentation: ServicePageData = {
  slug: "manufacturer-representation",
  metaTitle: "Manufacturer Representation for Industrial & Heavy Equipment Brands",
  metaDescription:
    "Truck and Speed represents heavy equipment and industrial manufacturers, building dealer networks, channel strategy, and revenue-driving partnerships nationwide.",
  eyebrow: "Manufacturer Representation",
  heroTitle: "Your Brand, Represented With Precision",
  heroDescription:
    "We act as the boots-on-the-ground extension of your manufacturing team — building dealer relationships, opening new territories, and representing your equipment the way it deserves to be shown.",
  heroImage: images.equipExcavatorSite,
  stats: [
    { value: "180+", label: "Active Partnerships" },
    { value: "34", label: "States Covered" },
    { value: "12 yrs", label: "Channel Experience" },
  ],
  introEyebrow: "Why Representation Matters",
  introHeading: "A Dedicated Sales & Channel Force for Your Equipment Line",
  introParagraphs: [
    "Manufacturers build exceptional equipment — but exceptional equipment still needs the right relationships to reach the field. Truck and Speed serves as a dedicated manufacturer's representative, carrying your product line into new dealer networks, regional markets, and fleet accounts with the technical fluency of an in-house sales team.",
    "We embed with your engineering and product teams to understand specifications inside and out, then translate that expertise into dealer training, territory development, and account relationships that compound over time.",
  ],
  introImage: images.equipLoader,
  introHighlights: [
    "Dedicated territory and account management",
    "Dealer recruitment, onboarding, and training",
    "Trade show and industry event representation",
    "Competitive positioning and pricing strategy support",
  ],
  features: [
    { icon: "handshake", title: "Dealer Development", description: "We identify, vet, and onboard dealer partners aligned with your brand standards and growth targets." },
    { icon: "trending-up", title: "Territory Strategy", description: "Market mapping and account prioritization to unlock underserved regions and fleet segments." },
    { icon: "construction", title: "Product Training", description: "Technical walkthroughs that equip dealer sales teams to sell your equipment with confidence." },
    { icon: "tent", title: "Trade Show Presence", description: "On-site representation at major industry events, from booth strategy to live product demos." },
    { icon: "clipboard-list", title: "Contract & Pricing Support", description: "Structuring dealer agreements and pricing tiers that protect margin while driving volume." },
    { icon: "repeat", title: "Account Retention", description: "Ongoing relationship management to keep dealer partners engaged, informed, and performing." },
  ],
  videoUrl: videos.restAreaAerial,
  videoPoster: images.aerialWarehouseLarge,
  videoHeading: "Representation That Shows Up in the Field",
  videoText:
    "From dealer lots to jobsites, our team travels with your equipment — capturing real deployment footage that builds credibility with the next buyer while reinforcing every relationship we manage.",
  gallery: [
    { src: images.equipExcavatorSite, caption: "Dealer Lot Walkthrough" },
    { src: images.equipFrontLoader, caption: "Territory Site Visit" },
    { src: images.equipGravel, caption: "Live Equipment Demo" },
    { src: images.equipDirtRoad, caption: "Fleet Account Review" },
    { src: images.aerialWarehouseRoofs, caption: "Distribution Facility" },
  ],
  processHeading: "Field-Tested Results",
  processIntro: "A selection of representation engagements across construction, ag, and fleet equipment brands.",
  faqs: [
    { q: "What industries do you provide manufacturer representation for?", a: "We primarily represent heavy equipment, construction machinery, trucking and fleet equipment, and agricultural manufacturers, along with select industrial component and aftermarket parts producers." },
    { q: "Do you replace our internal sales team?", a: "No — we extend it. We work alongside your existing sales and product teams, filling territory gaps, managing dealer relationships, and providing field representation where you need additional coverage." },
    { q: "How is compensation structured?", a: "Engagements are structured as retainer, commission, or hybrid models depending on territory scope and account volume. We'll recommend the right structure during discovery." },
    { q: "Can you help us enter a new region or dealer network?", a: "Yes, new market entry is one of our core specialties — from market mapping and dealer vetting to first-year relationship management." },
  ],
  relatedServices: [
    { label: "Consulting & Advisory", to: "/consulting-advisory" },
    { label: "Business Development", to: "/process" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
  ],
  ctaHeading: "Let's Expand Your Dealer Network",
  ctaSubtext: "Tell us about your equipment line and current channel gaps — we'll map a representation strategy built for growth.",
  ctaImage: images.equipSunsetReady,
};

export const consultingAdvisory: ServicePageData = {
  slug: "consulting-advisory",
  metaTitle: "Industrial Consulting & Business Advisory Services",
  metaDescription:
    "Strategic consulting and advisory for industrial and heavy equipment companies — go-to-market strategy, operations, brand positioning, and growth planning.",
  eyebrow: "Consulting & Advisory",
  heroTitle: "Strategic Clarity for Industrial Growth",
  heroDescription:
    "We advise manufacturers, dealers, and fleet operators on the decisions that matter most — positioning, channel strategy, market entry, and the operational shifts required to scale.",
  heroImage: images.bizMeeting,
  stats: [
    { value: "60+", label: "Advisory Engagements" },
    { value: "12 yrs", label: "Industrial Focus" },
    { value: "97%", label: "Client Retention" },
  ],
  introEyebrow: "How We Advise",
  introHeading: "Boardroom Thinking Built for the Shop Floor",
  introParagraphs: [
    "Industrial businesses face a different set of pressures than typical corporate clients — long sales cycles, capital-intensive equipment, dealer politics, and buyers who trust performance over polish. Our advisory practice is built specifically around that reality.",
    "We work directly with ownership and leadership teams to diagnose growth bottlenecks, then build practical roadmaps covering everything from brand positioning to channel economics and expansion sequencing.",
  ],
  introImage: images.bizPartners,
  introHighlights: [
    "Go-to-market and channel strategy",
    "Brand positioning and competitive audits",
    "Growth planning and market entry roadmaps",
    "Operational and sales process assessment",
  ],
  features: [
    { icon: "compass", title: "Market Positioning", description: "Clarify how your brand should be perceived against direct and adjacent competitors." },
    { icon: "bar-chart", title: "Growth Roadmapping", description: "Multi-quarter plans tying marketing, sales, and channel investment to revenue targets." },
    { icon: "wrench", title: "Operational Review", description: "Assessment of sales processes, CRM usage, and lead handling to identify leakage." },
    { icon: "globe", title: "Market Entry Planning", description: "Structured approach for entering new regions, verticals, or dealer territories." },
    { icon: "message-circle", title: "Executive Advisory", description: "Ongoing strategic counsel for ownership and leadership teams navigating growth decisions." },
    { icon: "search", title: "Competitive Intelligence", description: "Continuous monitoring of competitor pricing, messaging, and channel moves." },
  ],
  videoUrl: videos.industrialMachineCloseup,
  videoPoster: images.factoryHighTech,
  videoHeading: "Advisory Grounded in Industrial Reality",
  videoText:
    "Our consultants spend time on your shop floor and in your trucks before drafting a single recommendation — strategy built from operational truth, not generic frameworks.",
  gallery: [
    { src: images.bizMeeting, caption: "Leadership Strategy Session" },
    { src: images.bizWomenMeeting, caption: "Growth Planning Workshop" },
    { src: images.bizMenSofa, caption: "Executive Advisory" },
    { src: images.bizPapers, caption: "Operational Review" },
    { src: images.factoryHighTech, caption: "Facility Assessment" },
  ],
  processHeading: "Advisory Snapshots",
  processIntro: "Consulting engagements spanning manufacturers, dealers, and fleet operators.",
  faqs: [
    { q: "Who is consulting and advisory for?", a: "Manufacturers, dealers, distributors, and fleet operators in industrial and heavy equipment sectors who need outside strategic counsel on growth, positioning, or operations." },
    { q: "How long do advisory engagements run?", a: "Most engagements run 3 to 12 months, though many clients retain us on an ongoing quarterly advisory basis after the initial roadmap is delivered." },
    { q: "Do you only advise, or do you also execute?", a: "Both. We can hand off a roadmap to your internal team or fully execute the marketing, media, and representation components through our other service lines." },
    { q: "Can you assess our current marketing and sales operations?", a: "Yes — an operational audit is typically the first phase of any advisory engagement, covering everything from lead handling to dealer communication." },
  ],
  relatedServices: [
    { label: "Manufacturer Representation", to: "/manufacturer-representation" },
    { label: "Our Process", to: "/process" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
  ],
  ctaHeading: "Get an Outside Perspective on Growth",
  ctaSubtext: "Schedule a discovery call and we'll identify the highest-leverage moves for your business.",
  ctaImage: images.bizStaff,
};

export const industrialMarketing: ServicePageData = {
  slug: "industrial-marketing",
  metaTitle: "Industrial Marketing Agency for Equipment & Manufacturing Brands",
  metaDescription:
    "Full-service industrial marketing — brand strategy, digital campaigns, trade show creative, and demand generation built for equipment manufacturers and dealers.",
  eyebrow: "Industrial Marketing",
  heroTitle: "Marketing Built for Steel, Not Startups",
  heroDescription:
    "Generic marketing agencies don't understand duty cycles, dealer networks, or capital equipment buying committees. We do — and we build campaigns that speak directly to the industrial buyer.",
  heroImage: images.factoryFloorCrates,
  stats: [
    { value: "38M+", label: "Impressions Delivered" },
    { value: "640+", label: "Campaigns Produced" },
    { value: "12 yrs", label: "Industrial Focus" },
  ],
  introEyebrow: "Marketing That Understands Iron",
  introHeading: "Demand Generation for Long Sales Cycles",
  introParagraphs: [
    "Industrial buying decisions aren't impulsive — they involve specs, budgets, and multiple stakeholders. Our marketing approach is engineered around that reality, combining brand-building content with performance channels tuned to procurement timelines.",
    "From digital campaigns to dealer co-op marketing kits, every asset we build is designed to move a technical buyer one step closer to a purchase order.",
  ],
  introImage: images.factoryHighTech,
  introHighlights: [
    "Brand strategy and visual identity systems",
    "Paid digital, SEO, and dealer co-op campaigns",
    "Trade show and event marketing creative",
    "Sales enablement and spec-sheet design",
  ],
  features: [
    { icon: "target", title: "Demand Generation", description: "Multi-channel campaigns targeting fleet managers, procurement teams, and dealer networks." },
    { icon: "tag", title: "Brand Systems", description: "Visual identity, messaging, and positioning built for how industrial buyers actually evaluate brands." },
    { icon: "monitor", title: "Digital & SEO", description: "Websites, search visibility, and content built to rank for high-intent equipment and parts queries." },
    { icon: "package", title: "Sales Enablement", description: "Spec sheets, brochures, and dealer kits that make it easy to close technical buyers." },
    { icon: "trophy", title: "Trade Show Creative", description: "Booth graphics, signage, and campaign tie-ins that make your presence impossible to miss." },
    { icon: "mail", title: "Dealer Co-Op Marketing", description: "Localized campaign templates dealers can deploy while staying on-brand." },
  ],
  videoUrl: videos.printingPress,
  videoPoster: images.factoryBottling,
  videoHeading: "Campaigns Built From the Ground Up",
  videoText:
    "We plan every campaign around your actual production and dealer calendar — coordinating creative, media buys, and sales enablement into a single push instead of disconnected tactics.",
  gallery: [
    { src: images.factoryFloorCrates, caption: "Campaign Production Day" },
    { src: images.factoryBottling, caption: "Facility Content Capture" },
    { src: images.factoryCans, caption: "Product Line Feature" },
    { src: images.aerialPort, caption: "Distribution Campaign" },
    { src: images.factoryHeavyMachinery, caption: "Spec Sheet Photography" },
  ],
  processHeading: "Campaign Highlights",
  processIntro: "Recent marketing engagements across manufacturing, fleet, and equipment brands.",
  faqs: [
    { q: "How is industrial marketing different from typical B2B marketing?", a: "Industrial buyers evaluate specs, total cost of ownership, and dealer support alongside brand perception. Our campaigns are built around technical credibility first, brand appeal second — the order that actually drives purchase decisions." },
    { q: "Do you work with our existing dealer network on co-op marketing?", a: "Yes, we regularly build dealer co-op kits and localized campaign templates that keep your regional partners on-brand while giving them flexibility." },
    { q: "Can you manage our website and SEO alongside campaigns?", a: "Yes — digital infrastructure, SEO, and paid media are core parts of our marketing service and are typically integrated with broader campaign work." },
    { q: "What does a typical engagement include?", a: "Most engagements combine strategy, creative production, digital deployment, and performance reporting on a monthly or quarterly cadence." },
  ],
  relatedServices: [
    { label: "Professional Photography", to: "/professional-photography" },
    { label: "Commercial Media Production", to: "/commercial-media-production" },
    { label: "Heavy Equipment Campaigns", to: "/heavy-equipment-campaigns" },
  ],
  ctaHeading: "Launch a Campaign That Actually Sells Iron",
  ctaSubtext: "Share your product line and goals — we'll come back with a channel and creative plan within days.",
  ctaImage: images.factoryVintage,
};

export const truckAndVanUpfitting: ServicePageData = {
  slug: "truck-and-van-upfitting",
  metaTitle: "Truck & Van Upfitting for Fleets, Contractors & Work Vehicles",
  metaDescription:
    "Professional truck and van upfitting solutions for fleet operators, contractors, municipalities, and commercial vehicle owners — from ladder racks to interior systems.",
  eyebrow: "Truck & Van Upfitting",
  heroTitle: "Professional Truck & Van Upfitting Solutions",
  heroDescription:
    "Custom commercial vehicle installations for fleets and work vehicles — engineered to improve organization, durability, safety, and day-to-day productivity.",
  heroImage: images.truckOrangeFreightliner,
  heroVideo: videos.truckstopAerial,
  stats: [
    { value: "100+", label: "Vehicle Upfits" },
    { value: "24/7", label: "Fleet Support" },
    { value: "12 yrs", label: "Installation Experience" },
  ],
  introEyebrow: "Built for Work",
  introHeading: "Upfitting that Turns Vehicles Into Better Tools",
  introParagraphs: [
    "Truck and Speed delivers premium upfitting solutions for fleet vans, commercial trucks, utility vehicles, municipal fleets, contractor rigs, and personal work vehicles. Every installation is planned around how your team uses the vehicle day in and day out.",
    "From ladder racks, shelving, and running boards to flooring, wall systems, and cargo management solutions, our work is built for productivity, durability, safety, and long-term organization that looks as good as it performs."
  ],
  introImage: images.portraitManTruck,
  introHighlights: [
    "Fleet van and truck upfitting",
    "Ladder rack, running board, and shelving installations",
    "Interior wall, flooring, and cargo management systems",
    "Custom accessories and utility vehicle upgrades",
  ],
  features: [
    { icon: "truck", title: "Fleet Van Upfitting", description: "Interior layouts, shelving, wall systems, and storage designed for service and delivery operations." },
    { icon: "construction", title: "Fleet Truck Upfitting", description: "Work-ready installations for contractors, utilities, telecommunications, and municipal fleets." },
    { icon: "store", title: "Cargo Management", description: "Smart organization systems that improve access, protect tools, and increase payload efficiency." },
    { icon: "shield-check", title: "Protective Equipment", description: "Durable accessories and protective systems built for heavy use and rough jobsite conditions." },
    { icon: "settings", title: "Custom Accessories", description: "Tailored components and add-ons that make your vehicle perform the way your operation demands." },
    { icon: "check-circle", title: "Professional Installation", description: "Clean, precise work completed by experienced installers with an eye for long-term durability." },
  ],
  videoUrl: videos.truckstopAerial,
  videoPoster: images.truckOrangeFreightliner,
  videoHeading: "Installation Work That Looks as Good as It Performs",
  videoText:
    "Our upfitting team combines premium products and professional installation to create clean, durable vehicle systems that stand up to real-world work.",
  gallery: [
    { src: images.truckOrangeFreightliner, caption: "Commercial Truck Upfit" },
    { src: images.portraitManTruck, caption: "Utility Vehicle Build" },
    { src: images.truckMountain, caption: "Work Truck Accessories" },
    { src: images.equipLoader, caption: "Fleet Equipment Installation" },
    { src: images.factoryConveyorWide, caption: "Interior Organization System" },
  ],
  processHeading: "Installation Highlights",
  processIntro: "A selection of upfit capabilities built for commercial fleets and work vehicles.",
  faqs: [
    { q: "What types of vehicles do you upfit?", a: "We install equipment and accessories for fleet vans, box trucks, service trucks, utility vehicles, contractor rigs, municipal fleets, and personal work trucks." },
    { q: "Can you help with custom fleet configurations?", a: "Yes. We work with fleet operators and individual owners to plan layouts, select products, and install systems that match the job at hand." },
    { q: "Do you provide installation only or full project support?", a: "We can support the full process from consultation and planning through installation and final quality inspection." },
    { q: "What kinds of accessories do you install?", a: "We install ladder racks, running boards, shelving, tool storage, cargo management systems, bed slides, interior wall panels, flooring, lighting, and more." },
  ],
  relatedServices: [
    { label: "Manufacturer Representation", to: "/manufacturer-representation" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
    { label: "Commercial Media Production", to: "/commercial-media-production" },
  ],
  ctaHeading: "Let's Build the Right Upfit for Your Vehicle",
  ctaSubtext: "Tell us what your truck or van needs to do better — we’ll help plan a professional installation that fits your workflow.",
  ctaImage: images.heroNightHighway,
};

export const professionalPhotography: ServicePageData = {
  slug: "professional-photography",
  metaTitle: "Professional Industrial & Equipment Photography Services",
  metaDescription:
    "On-location industrial and heavy equipment photography — product shots, facility imagery, and lifestyle photography for manufacturers and dealers.",
  eyebrow: "Professional Photography",
  heroTitle: "Photography That Makes Steel Look Like It Should",
  heroDescription:
    "From studio-quality product shots to raw jobsite documentary photography, our crews capture your equipment with the technical precision and visual polish your brand deserves.",
  heroImage: images.photoIndustrialGimbal,
  stats: [
    { value: "12K+", label: "Images Delivered" },
    { value: "300+", label: "Locations Shot" },
    { value: "48 hr", label: "Average Turnaround" },
  ],
  introEyebrow: "The Photography Difference",
  introHeading: "Every Angle Considered, Every Detail Sharp",
  introParagraphs: [
    "Equipment photography isn't just pointing a camera at a machine — it's understanding lighting for reflective steel, composing to show scale, and knowing which angle sells a spec sheet. Our photographers specialize exclusively in industrial and heavy equipment subjects.",
    "We shoot on your jobsite, in your facility, or in a controlled studio environment — whatever best represents how your equipment performs in the real world.",
  ],
  introImage: images.photoStudioProduct,
  introHighlights: [
    "On-location and studio product photography",
    "Facility, manufacturing, and jobsite documentary imagery",
    "Dealer lot and inventory photography programs",
    "High-resolution retouching and color-accurate delivery",
  ],
  features: [
    { icon: "camera", title: "Product Photography", description: "Studio and on-location shoots that highlight build quality, finishes, and technical detail." },
    { icon: "factory", title: "Facility Photography", description: "Documentary-style imagery of manufacturing floors, warehouses, and production lines." },
    { icon: "tractor", title: "Jobsite Documentation", description: "Real equipment captured in real working conditions — authentic, not staged." },
    { icon: "radar", title: "Aerial & Drone Imagery", description: "FAA-certified drone photography for scale, scope, and facility overviews." },
    { icon: "folder-open", title: "Dealer Inventory Shoots", description: "Consistent, repeatable photography programs for dealer lots and listings." },
    { icon: "palette", title: "Retouching & Color Grading", description: "Color-accurate post-production that keeps your brand palette consistent across every asset." },
  ],
  videoUrl: videos.freewayRural,
  videoPoster: images.truckMountain,
  videoHeading: "Behind the Lens, On Location",
  videoText:
    "Our photography teams travel to your facility, jobsite, or dealer lot with full lighting and grip equipment — capturing assets built for web, print, trade show, and dealer use simultaneously.",
  gallery: [
    { src: images.photoIndustrialGimbal, caption: "On-Location Product Shoot" },
    { src: images.photoStudioProduct, caption: "Studio Lighting Setup" },
    { src: images.photoProduct, caption: "Detail & Finish Photography" },
    { src: images.aerialSilos, caption: "Drone Facility Overview" },
    { src: images.equipGravel, caption: "Jobsite Documentation" },
  ],
  processHeading: "Recent Shoots",
  processIntro: "A sample of photography programs delivered for equipment manufacturers and dealers.",
  faqs: [
    { q: "Do you travel to our facility or jobsite?", a: "Yes, on-location photography is our specialty. We bring full lighting, grip, and drone equipment to your facility, dealer lot, or active jobsite." },
    { q: "What's the difference between studio and on-location shoots?", a: "Studio shoots offer full lighting control for clean product and catalog imagery, while on-location shoots capture equipment in authentic working environments for marketing and storytelling use." },
    { q: "How quickly do we receive final images?", a: "Standard turnaround is 5–7 business days, with rush 48-hour delivery available for time-sensitive launches and trade shows." },
    { q: "Can you set up an ongoing dealer inventory photography program?", a: "Yes, we build repeatable photography programs for multi-location dealers needing consistent, on-brand inventory imagery." },
  ],
  relatedServices: [
    { label: "Professional Videography", to: "/professional-videography" },
    { label: "Commercial Media Production", to: "/commercial-media-production" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
  ],
  ctaHeading: "Book a Photography Session",
  ctaSubtext: "Tell us about your product line, facility, or event — we'll build a shot list and crew plan around it.",
  ctaImage: images.photoFashion,
};

export const professionalVideography: ServicePageData = {
  slug: "professional-videography",
  metaTitle: "Professional Industrial Videography & Cinematography Services",
  metaDescription:
    "Cinematic industrial videography — product films, jobsite documentaries, drone footage, and brand films for equipment and manufacturing companies.",
  eyebrow: "Professional Videography",
  heroTitle: "Film Crews That Speak Industrial",
  heroDescription:
    "Our videography teams bring cinema-grade cameras, drones, and stabilized rigs into working facilities and active jobsites — capturing footage that feels as powerful as the equipment itself.",
  heroImage: images.crewCamera,
  stats: [
    { value: "640+", label: "Films Produced" },
    { value: "4K/6K", label: "Cinema-Grade Capture" },
    { value: "200+", label: "Drone Missions Flown" },
  ],
  introEyebrow: "Cinematic, Not Corporate",
  introHeading: "Video That Captures Power, Precision, and Scale",
  introParagraphs: [
    "Industrial equipment is inherently cinematic — the scale, the sound, the motion. Our videography team is built to capture that: cinema cameras, gimbals, drones, and sound design that turn a walkaround into a brand film.",
    "Whether it's a product launch film, a jobsite documentary, or dealer testimonial content, every project is shot and edited with the same craft you'd expect from a national ad campaign.",
  ],
  introImage: images.crewGroupRecording,
  introHighlights: [
    "Product launch and brand films",
    "Jobsite documentaries and case study videos",
    "Aerial and drone cinematography",
    "Dealer, testimonial, and training video production",
  ],
  features: [
    { icon: "clapperboard", title: "Brand & Launch Films", description: "Cinematic storytelling for new product launches and brand campaigns." },
    { icon: "plane", title: "Aerial Cinematography", description: "FAA-licensed drone pilots capturing scale, scope, and dramatic reveal shots." },
    { icon: "mic", title: "Testimonial & Case Study Video", description: "Customer and dealer stories shot on location for maximum authenticity." },
    { icon: "construction", title: "Jobsite Documentaries", description: "Long-form and short-form content capturing equipment in real working conditions." },
    { icon: "volume", title: "Sound Design & Color", description: "Full post-production including sound mixing, color grading, and motion graphics." },
    { icon: "smartphone", title: "Social-First Edits", description: "Vertical and short-form cutdowns optimized for social and dealer channels." },
  ],
  videoUrl: videos.mountainClimb,
  videoPoster: images.truckMountain,
  videoHeading: "From Storyboard to Final Cut",
  videoText:
    "Every video project runs through a full production pipeline — pre-production planning, on-site shooting with cinema equipment, and post-production finishing including color, sound, and motion graphics.",
  gallery: [
    { src: images.crewCamera, caption: "Cinema Camera Setup" },
    { src: images.crewGroupRecording, caption: "On-Site Production Crew" },
    { src: images.crewSilhouette, caption: "Lighting for Night Shoots" },
    { src: images.crewCameraman, caption: "Studio Video Production" },
    { src: images.truckMountain, caption: "Aerial Drone Capture" },
  ],
  processHeading: "Recent Productions",
  processIntro: "Video projects delivered for equipment brands, dealers, and manufacturers.",
  faqs: [
    { q: "What camera and drone equipment do you use?", a: "We shoot on cinema-grade 4K/6K cameras with a full range of lenses, gimbals, and FAA Part 107 licensed drones for aerial cinematography." },
    { q: "Can you produce both long-form and social content from one shoot day?", a: "Yes — most productions are planned to capture a hero brand film alongside a full set of short-form cutdowns for social and dealer use." },
    { q: "Do you handle scriptwriting and storyboarding?", a: "Yes, pre-production including scripting, storyboarding, and shot listing is included in every video production engagement." },
    { q: "How long does post-production take?", a: "Typical turnaround is 2–3 weeks for a full brand film with revisions, with expedited timelines available for launch deadlines." },
  ],
  relatedServices: [
    { label: "Commercial Media Production", to: "/commercial-media-production" },
    { label: "Professional Photography", to: "/professional-photography" },
    { label: "Heavy Equipment Campaigns", to: "/heavy-equipment-campaigns" },
  ],
  ctaHeading: "Bring Your Equipment to the Screen",
  ctaSubtext: "Share your launch timeline or campaign goal and we'll scope a production plan and crew.",
  ctaImage: images.crewSilhouette,
};

export const commercialMediaProduction: ServicePageData = {
  slug: "commercial-media-production",
  metaTitle: "Commercial Media Production for Industrial Brands",
  metaDescription:
    "End-to-end commercial media production — broadcast commercials, digital ads, and multi-channel content built for industrial and equipment brands.",
  eyebrow: "Commercial Media Production",
  heroTitle: "Full-Scale Media Production, One Partner",
  heroDescription:
    "From concept to broadcast-ready delivery, we manage the entire media production pipeline — commercials, digital ads, and multi-platform content built around your product line.",
  heroImage: images.crewManCamera,
  stats: [
    { value: "150+", label: "Commercials Produced" },
    { value: "25+", label: "Broadcast Placements" },
    { value: "9", label: "Full Production Crews" },
  ],
  introEyebrow: "One Production Partner, Every Channel",
  introHeading: "Media Production Built to Scale Across Platforms",
  introParagraphs: [
    "Commercial production for industrial brands requires more than a good camera — it requires production management that understands broadcast standards, digital ad specs, and dealer distribution simultaneously.",
    "We manage full production pipelines: casting, location scouting at active facilities, equipment logistics, union and safety compliance on jobsites, and final delivery across broadcast, digital, and dealer channels.",
  ],
  introImage: images.crewPhotoShoot,
  introHighlights: [
    "Broadcast and streaming commercial production",
    "Multi-platform digital ad creative",
    "Location scouting and jobsite production logistics",
    "Full pre-production through final delivery management",
  ],
  features: [
    { icon: "tv", title: "Broadcast Commercials", description: "TV and streaming-ready commercial production, from script to final broadcast master." },
    { icon: "smartphone", title: "Digital Ad Creative", description: "Platform-specific ad variants optimized for paid social, YouTube, and programmatic." },
    { icon: "map", title: "Location Production", description: "Full logistics management for shooting at active manufacturing sites and jobsites." },
    { icon: "film", title: "Multi-Camera Production", description: "Full crews capturing simultaneous angles for complex equipment demonstrations." },
    { icon: "users", title: "Talent & Casting", description: "Sourcing and directing on-camera talent, from operators to executive spokespeople." },
    { icon: "shield-check", title: "Compliance & Safety", description: "Jobsite safety coordination ensuring every shoot meets site and OSHA requirements." },
  ],
  videoUrl: videos.factoryWires,
  videoPoster: images.factoryFloorCrates,
  videoHeading: "Production Management From Start to Finish",
  videoText:
    "We coordinate every moving part of a commercial production — crew, talent, equipment, permits, and safety — so your team can focus on the equipment while we handle the media.",
  gallery: [
    { src: images.crewManCamera, caption: "Multi-Camera Production Day" },
    { src: images.crewPhotoShoot, caption: "On-Set Direction" },
    { src: images.photoShoot, caption: "Talent Coordination" },
    { src: images.factoryFloorCrates, caption: "Facility Location Shoot" },
    { src: images.aerialWarehouseLarge, caption: "Broadcast-Ready Aerial Plates" },
  ],
  processHeading: "Production Reel Highlights",
  processIntro: "Commercial and digital media projects delivered for industrial and equipment clients.",
  faqs: [
    { q: "Can you produce a commercial ready for broadcast television?", a: "Yes, we manage full broadcast-standard production including delivery specs, closed captioning, and traffic-ready masters for TV and streaming placement." },
    { q: "Do you manage location permits and safety compliance for jobsite shoots?", a: "Yes, our production managers coordinate site access, safety briefings, and compliance requirements for every jobsite or facility production." },
    { q: "Can one shoot produce assets for TV, digital, and social simultaneously?", a: "Absolutely — most commercial productions are planned to generate a full asset library spanning broadcast, digital ads, and social content from a single production day." },
    { q: "What's the typical budget range for a commercial production?", a: "Budgets vary by scope, crew size, and location complexity. We provide detailed, itemized production budgets during the proposal phase." },
  ],
  relatedServices: [
    { label: "Professional Videography", to: "/professional-videography" },
    { label: "Heavy Equipment Campaigns", to: "/heavy-equipment-campaigns" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
  ],
  ctaHeading: "Plan Your Next Commercial Production",
  ctaSubtext: "Tell us about your product, timeline, and target channels — we'll scope crew, budget, and schedule.",
  ctaImage: images.crewGroupRecording,
};

export const heavyEquipmentCampaigns: ServicePageData = {
  slug: "heavy-equipment-campaigns",
  metaTitle: "Heavy Equipment Marketing Campaigns for Manufacturers & Dealers",
  metaDescription:
    "Full-scale heavy equipment marketing campaigns — launch strategy, media production, and dealer activation for construction, ag, and fleet equipment brands.",
  eyebrow: "Heavy Equipment Campaigns",
  heroTitle: "Campaigns Engineered for Heavy Iron",
  heroDescription:
    "We build complete go-to-market campaigns for heavy equipment brands — combining strategy, cinematic production, and dealer activation into a single coordinated launch.",
  heroImage: images.equipSunsetBeach,
  stats: [
    { value: "90+", label: "Equipment Launches" },
    { value: "34", label: "Dealer Networks Activated" },
    { value: "38M+", label: "Campaign Impressions" },
  ],
  introEyebrow: "Full-Funnel Equipment Campaigns",
  introHeading: "From Announcement to Dealer Floor",
  introParagraphs: [
    "Launching heavy equipment successfully takes more than a press release — it requires coordinated media, dealer readiness, and a demand generation engine built around long consideration cycles.",
    "Our heavy equipment campaigns integrate every service we offer — representation, consulting, photography, videography, and media production — into one unified launch built around your release timeline.",
  ],
  introImage: images.equipExcavatorSite,
  introHighlights: [
    "Integrated launch strategy across every channel",
    "Dealer activation kits and co-op campaign templates",
    "Cinematic product reveal films and photography",
    "Trade show, digital, and direct sales enablement",
  ],
  features: [
    { icon: "rocket", title: "Launch Strategy", description: "Full campaign roadmap tied to your production timeline and dealer rollout schedule." },
    { icon: "video", title: "Reveal Films", description: "Cinematic product reveal videos built to headline your launch across every channel." },
    { icon: "store", title: "Dealer Activation Kits", description: "Ready-to-deploy marketing kits equipping dealers to sell new equipment on day one." },
    { icon: "megaphone", title: "Trade Show Campaigns", description: "Coordinated booth creative, signage, and media timed to major industry events." },
    { icon: "wifi", title: "Digital Demand Generation", description: "Paid and organic campaigns targeting fleet buyers and procurement decision-makers." },
    { icon: "trending-up", title: "Performance Tracking", description: "Campaign reporting tied to dealer inquiries, quote requests, and pipeline movement." },
  ],
  videoUrl: videos.truckstopAerial,
  videoPoster: images.equipSunsetBeach,
  videoHeading: "A Coordinated Launch, Not a Single Asset",
  videoText:
    "Heavy equipment campaigns succeed when every channel launches in sync. We manage the full timeline — from teaser content to dealer floor activation — so nothing launches out of step.",
  gallery: [
    { src: images.equipSunsetBeach, caption: "Product Reveal Shoot" },
    { src: images.equipExcavatorSite, caption: "Launch Day Documentation" },
    { src: images.equipFrontLoader, caption: "Dealer Activation Event" },
    { src: images.equipSunsetClose, caption: "Detail Feature Photography" },
    { src: images.aerialPort, caption: "Distribution Campaign Support" },
  ],
  processHeading: "Launch Case Studies",
  processIntro: "Recent heavy equipment campaigns spanning construction, agriculture, and fleet segments.",
  faqs: [
    { q: "What does a full equipment launch campaign include?", a: "A complete campaign typically includes launch strategy, photography and video production, dealer activation kits, trade show creative, and coordinated digital deployment." },
    { q: "How far in advance should we start planning a launch campaign?", a: "We recommend engaging 4-6 months before a planned launch date to allow time for production, dealer preparation, and channel sequencing." },
    { q: "Can you coordinate with our internal marketing team?", a: "Yes, we regularly work alongside internal marketing departments, providing production and channel execution while your team retains final approval and brand oversight." },
    { q: "Do you support ongoing campaigns after launch, or just the initial push?", a: "Both — many clients retain us for post-launch optimization, seasonal campaigns, and dealer support well beyond the initial release." },
  ],
  relatedServices: [
    { label: "Manufacturer Representation", to: "/manufacturer-representation" },
    { label: "Commercial Media Production", to: "/commercial-media-production" },
    { label: "Industrial Marketing", to: "/industrial-marketing" },
  ],
  ctaHeading: "Plan Your Next Equipment Launch",
  ctaSubtext: "Share your launch date and target dealer network — we'll build a coordinated campaign roadmap.",
  ctaImage: images.equipSunsetReady,
};
