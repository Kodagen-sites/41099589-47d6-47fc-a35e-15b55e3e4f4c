// content/site-config.ts
//
// Single source of truth for the Forgeline marketing site. Every page,
// header, footer, and SEO helper reads from this object.
//
// NOTE: "Forgeline" is an INVENTED brand name — the build intake gave no
// company name. Treat the name, contact details, and social handles as
// placeholders to be replaced with the real business identity.

export const siteConfig = {
  company: {
    name: "Forgeline",
    tagline: "Heavy industry, precision-built",
    description:
      "Forgeline engineers, fabricates, and maintains mission-critical industrial systems — from forged rotating components to full plant infrastructure — for operators who cannot afford downtime.",
    email: "sales@forgeline.example",
    phone: "+1 (415) 555-0147",
    location: "San Francisco, CA",
  },

  brand: {
    primary: "#E08A3C",
    accent: "#5E7E9E",
    bg: "#0C1623",
  },

  social: {
    LinkedIn: "https://www.linkedin.com/company/forgeline",
    YouTube: "https://www.youtube.com/@forgeline",
    X: "",
  },

  // Primary navigation CTA labels.
  cta: {
    primary: "Talk to sales",
    secondary: "Explore capabilities",
  },

  ctaBlock: {
    heading: "Put a number on your next shutdown.",
    description:
      "Tell us the asset, the tolerance, and the deadline. We will tell you what it takes to build, install, and keep it running.",
  },

  hero: {
    h1: [
      { text: "We forge the parts" },
      { text: "industry runs on.", accent: true },
    ],
  },

  // Scroll-cinematic hero (Archetype G, scrub-cinematic). The frame sequence
  // was generated live (Nano Banana keyframes → Veo motion → ffmpeg frames)
  // and uploaded to Supabase Storage. ScrubHero reads frameUrlTemplate from
  // content/frames-manifest.json; the values below mirror that manifest.
  scrollHero: {
    archetype: "G",
    styleId: "scrub-cinematic",
    assetMode: "live-generate" as const,
    imageUrl:
      "https://zykgxmubadvmlxpkqrzd.supabase.co/storage/v1/object/public/site-assets/41099589-47d6-47fc-a35e-15b55e3e4f4c/images/scene-1-start.png",
    frameCount: 192,
    scrollDistance: 6,
  },

  mixedMedia: {
    skipSecondaryVideo: true,
    accentEyebrow: "The outcome",
    accentLine: "When the line cannot stop, the part cannot fail.",
  },

  sectionThemeWord: "Tolerance",

  servicesHeading: "What we build and maintain",

  services: [
    {
      slug: "precision-forging",
      name: "Precision Forging",
      description:
        "Closed-die and open-die forging of turbine, drivetrain, and pressure components in carbon, alloy, and stainless steel.",
      highlights: [
        "Forgings from 2 kg to 18 metric tons",
        "Grain-flow optimized for fatigue life",
        "Full material traceability and NADCAP-aligned process control",
      ],
    },
    {
      slug: "cnc-machining",
      name: "CNC Machining",
      description:
        "5-axis machining of forged and cast blanks to final tolerance, including hard-turning and grinding of critical sealing surfaces.",
      highlights: [
        "Tolerances held to ±0.005 mm on critical features",
        "Lights-out machining for high-volume runs",
        "In-process CMM verification",
      ],
    },
    {
      slug: "fabrication-welding",
      name: "Fabrication & Welding",
      description:
        "Heavy structural fabrication and coded welding for pressure vessels, skids, and plant structures built to ASME and AWS.",
      highlights: [
        "ASME Section VIII pressure-vessel fabrication",
        "Certified welders across SMAW, GTAW, and FCAW",
        "PWHT and full NDE in-house",
      ],
    },
    {
      slug: "plant-installation",
      name: "Plant Installation",
      description:
        "Turnkey installation and commissioning of process lines, rotating equipment, and material-handling systems.",
      highlights: [
        "Precision laser alignment and grouting",
        "Commissioning and performance testing",
        "Brownfield tie-ins with minimal downtime",
      ],
    },
    {
      slug: "predictive-maintenance",
      name: "Predictive Maintenance",
      description:
        "Condition monitoring, vibration analysis, and planned overhaul programs that turn unplanned failures into scheduled work.",
      highlights: [
        "Vibration, thermography, and oil analysis",
        "Remote condition-monitoring dashboards",
        "Root-cause failure analysis",
      ],
    },
    {
      slug: "emergency-repair",
      name: "Emergency Repair",
      description:
        "24/7 breakdown response with on-site machining, weld repair, and component remanufacture to get the line back up.",
      highlights: [
        "On-site line boring and machining",
        "Reverse-engineering of obsolete parts",
        "Guaranteed response windows under SLA",
      ],
    },
  ],

  features: [
    {
      title: "One partner from billet to running asset.",
      description:
        "Most operators stitch together a forge, a machine shop, a fabricator, and an installer — and own every gap between them. Forgeline closes that loop under one roof and one accountable team.",
    },
    {
      title: "Metallurgy that earns its tolerance",
      description:
        "Every forging is designed around grain flow and fatigue life, not just dimensions.",
    },
    {
      title: "Documented, every step",
      description:
        "Material certs, heat numbers, NDE results, and inspection reports follow the part for its whole life.",
    },
    {
      title: "Built for the shutdown clock",
      description:
        "Schedules are engineered backward from your downtime window, not forward from ours.",
    },
  ],

  whyUs: {
    heading: "Why operators choose Forgeline",
    items: [
      {
        description:
          "A micron of tolerance is the difference between a part that runs for a decade and one that takes the line down on a Tuesday. We build to the number that keeps you running.",
      },
      {
        description:
          "Single accountable team from design through commissioning — no finger-pointing across vendors.",
      },
      {
        description:
          "Full traceability on every component, so audits and failure investigations take hours, not weeks.",
      },
    ],
  },

  process: [
    {
      step: "01",
      title: "Scope & metallurgy",
      description:
        "We start from the duty cycle, not the drawing — defining material, process, and tolerance against how the part actually has to live.",
    },
    {
      step: "02",
      title: "Forge & machine",
      description:
        "Forging, heat treatment, and 5-axis machining run as one controlled process with inspection built into every stage.",
    },
    {
      step: "03",
      title: "Verify & document",
      description:
        "NDE, dimensional CMM, and material certification produce a complete, auditable record before anything ships.",
    },
    {
      step: "04",
      title: "Install & sustain",
      description:
        "We install, align, and commission on site — then keep the asset healthy with condition monitoring and planned overhauls.",
    },
  ],

  manifesto:
    "Industry does not forgive guesswork. Every part we make carries load, heat, and consequence — so we treat tolerance as a promise, not a target.",

  aboutHeading: "Built by people who have stood next to the machine at 3 a.m.",

  aboutStory:
    "Forgeline was founded by metallurgists and field engineers who spent their careers being called in after the failure — when a forged shaft cracked, a weld let go, or a misaligned drive shook a foundation apart. They were tired of cleaning up work that was never built right the first time. So they built a shop where the people who design the part, forge it, machine it, and install it all answer to the same standard: it has to run, and it has to keep running. Today that principle runs through everything we make for operators across heavy industry.",

  values: [
    {
      title: "Tolerance is a promise",
      description:
        "The number on the drawing is a commitment to the people running the asset. We hold it.",
    },
    {
      title: "Own the whole part",
      description:
        "From billet to commissioned asset, one team is accountable for how it performs.",
    },
    {
      title: "Document like it matters",
      description:
        "Because it does. Traceability protects our customers long after we leave the site.",
    },
  ],

  stats: [
    { value: "18t", label: "Largest single forging" },
    { value: "0.005mm", label: "Critical-feature tolerance" },
    { value: "24/7", label: "Emergency response" },
    { value: "40+", label: "Industrial sectors served" },
  ],

  work: [
    {
      slug: "turbine-rotor-remanufacture",
      title: "Turbine rotor remanufacture",
      sector: "Power generation",
      summary:
        "Reverse-engineered and re-forged a discontinued turbine rotor, returning a 90 MW unit to service six weeks ahead of the OEM lead time.",
    },
    {
      slug: "pressure-vessel-fabrication",
      title: "ASME pressure-vessel skid",
      sector: "Chemical processing",
      summary:
        "Designed, fabricated, and stamped a skid-mounted reactor vessel package, installed and commissioned during a single planned shutdown.",
    },
    {
      slug: "mill-drive-alignment",
      title: "Rolling-mill drive overhaul",
      sector: "Steel & metals",
      summary:
        "Overhauled and laser-aligned a primary mill drivetrain, cutting vibration by 70% and ending a recurring bearing-failure cycle.",
    },
    {
      slug: "conveyor-line-install",
      title: "Material-handling line install",
      sector: "Mining & aggregates",
      summary:
        "Turnkey install of a 1.2 km conveyor and transfer-tower system, delivered on schedule with zero lost-time incidents.",
    },
  ],

  trustBar: [
    "ASME certified",
    "AWS coded welding",
    "ISO 9001",
    "ITAR registered",
    "24/7 emergency response",
  ],

  headerVariant: "split-edges",

  seo: {
    siteUrl: "https://forgeline.example",
    defaultTitle: "Forgeline — Heavy industry, precision-built",
    defaultDescription:
      "Forgeline engineers, forges, fabricates, installs, and maintains mission-critical industrial systems for operators who cannot afford downtime.",
    defaultOgImage:
      "https://zykgxmubadvmlxpkqrzd.supabase.co/storage/v1/object/public/site-assets/41099589-47d6-47fc-a35e-15b55e3e4f4c/images/scene-1-start.png",
    twitterHandle: "@forgeline",
    locale: "en_US",
  },
} as const;

export type SiteConfig = typeof siteConfig;
