export const site = {
  name: "EVRO",
  title: "EVRO — Custom Sportswear & Apparel Manufacturing",
  description:
    "EVRO is a Sialkot-based custom sportswear and apparel manufacturing partner for made-to-order teamwear, performance clothing and customised apparel projects.",
  location: "Sialkot, Pakistan",
  positioning: "Custom sportswear and apparel manufacturing, made to order in Sialkot, Pakistan.",
};

export const routes = {
  home: "/",
  products: "/customisation-and-products",
  manufacturing: "/manufacturing",
  contact: "/contact",
};

export const navItems = [
  { label: "Home", href: routes.home },
  { label: "Customisation & Products", href: routes.products },
  { label: "Manufacturing", href: routes.manufacturing },
  { label: "Contact", href: routes.contact },
];

export const images = {
  hero: {
    src: "/assets/hero-collection.webp",
    width: 1536,
    height: 1024,
    alt: "Coordinated custom sportswear collection in burgundy, charcoal and white",
  },
  teamwear: {
    src: "/assets/product-teamwear.webp",
    width: 1200,
    height: 1500,
    alt: "Custom burgundy teamwear jersey with charcoal shorts and white socks",
  },
  training: {
    src: "/assets/product-training.webp",
    width: 1200,
    height: 1500,
    alt: "Charcoal and burgundy performance training apparel with a white technical tee",
  },
  outerwear: {
    src: "/assets/product-outerwear.webp",
    width: 1200,
    height: 1500,
    alt: "Burgundy custom track jacket with charcoal tapered track pants",
  },
  institutional: {
    src: "/assets/product-institutional.webp",
    width: 1200,
    height: 1500,
    alt: "Folded custom polo, quarter-zip and performance apparel in brand colours",
  },
  sewing: {
    src: "/assets/manufacturing-sewing.webp",
    width: 1200,
    height: 1500,
    alt: "Close view of burgundy technical fabric being stitched with white thread",
  },
  quality: {
    src: "/assets/manufacturing-quality.webp",
    width: 1200,
    height: 1500,
    alt: "Custom burgundy garment detailing with measuring tape and specification papers",
  },
};

export const products = [
  {
    title: "Teamwear & Coordinated Kits",
    image: images.teamwear,
    description:
      "Made-to-order tops, bottoms and coordinated sets shaped around your colours, crest, identity and player markings.",
  },
  {
    title: "Training & Performance Layers",
    image: images.training,
    description:
      "Technical tees, compression layers, shorts and training garments specified for movement, comfort and repeated use.",
  },
  {
    title: "Tracksuits & Outerwear",
    image: images.outerwear,
    description:
      "Custom tracksuits, warm-ups and outer layers with considered trims, fits, details and coordinated branding.",
  },
  {
    title: "Institutional & Brand Apparel",
    image: images.institutional,
    description:
      "Polos, quarter-zips, uniforms and wider apparel programmes for institutions, organisations, businesses and brands.",
  },
];

export const customisationOptions = [
  {
    title: "Colours & Panels",
    text: "Build a garment around your existing palette or develop a new coordinated colour system.",
  },
  {
    title: "Patterns & Artwork",
    text: "Translate reference artwork, repeat patterns, graphic motifs and design directions into production requirements.",
  },
  {
    title: "Logos & Crests",
    text: "Position and scale identity artwork with the appropriate application method and garment placement.",
  },
  {
    title: "Names & Numbering",
    text: "Add player, member or staff identification according to the approved project specification.",
  },
  {
    title: "Fit & Sizing",
    text: "Discuss size runs, fit preferences, grading and garment measurements during the requirements stage.",
  },
  {
    title: "Fabric & Finishing",
    text: "Select suitable materials, trims, construction details and finishes subject to project feasibility.",
  },
];

export const processSteps = [
  {
    title: "Enquiry",
    text: "Share your product requirements, reference artwork, identity materials or the challenge you need to solve.",
  },
  {
    title: "Requirements",
    text: "EVRO reviews the intended use, garment types, sizing, quantities, customisation and finishing considerations.",
  },
  {
    title: "Customisation",
    text: "Your colours, artwork, logos, names, numbers, fit and other approved specifications are developed into a clear brief.",
  },
  {
    title: "Quotation",
    text: "Pricing is prepared against the agreed project scope rather than a generic off-the-shelf catalogue.",
  },
  {
    title: "Approval",
    text: "The design direction, specifications and order details are confirmed before production is released.",
  },
  {
    title: "Production & Dispatch",
    text: "Confirmed made-to-order garments proceed through production, finishing and coordinated dispatch.",
  },
];

export const audiences = [
  "Teams and clubs",
  "Academies and institutions",
  "Organisations and businesses",
  "Apparel brands and labels",
];
