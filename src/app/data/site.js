// Single source of truth for business details, navigation, services and stats.
// Edit values here and every page/section that uses them updates together.

import logo from "#/logo.webp";
import turnkeyContractorImage from "#/turnkey-contractor.webp";
import paintingWorkImage from "#/painting-work.webp";
import civilWorkImage from "#/civil-work.webp";
import electricalWorkImage from "#/electrical-work.webp";
import carpenterWorkImage from "#/carpenter-work.webp";
import modularKitchenImage from "#/modular-kitchen.webp";
import fabricationWorkImage from "#/fabrication-work.webp";
import interiorDesignImage from "#/interior-design.webp";
import tilingFlooringImage from "#/tiling-flooring.webp";
import falseCeilingImage from "#/false-ceiling.webp";

export const business = {
  name: "Vikas Enterprises",
  logo,
  foundedYear: 2001,
  phone: "+919321048241",
  phoneDisplay: "+91 9321048241",
  email: "vikasenterprises201@gmail.com",
  address: "Ghansoli, Navi Mumbai",
  mapsUrl: "https://maps.google.com?q=Ghansoli,+Navi+Mumbai",
  siteUrl: "https://vikas-enterprises.vercel.app",
  description:
    "Vikas Enterprises, founded in 2001, has become a trusted leader in Navi Mumbai's renovation scene. We specialize in all aspects of interior decoration, from Ghansoli and beyond.",
};

// Search engine and link preview metadata
export const seo = {
  keywords: [
    "interior design",
    "interior designer Navi Mumbai",
    "renovation",
    "modular kitchen",
    "false ceiling",
    "turnkey contractor",
    "Ghansoli",
    "home decor",
  ],
  ogImage: {
    url: "/assets/hero-background.webp",
    width: 1920,
    height: 1080,
    type: "image/webp",
    alt: "Vikas Enterprises interior design",
  },
};

// Credited in the footer and page metadata
export const developer = {
  name: "Mukesh Sharma",
  url: "https://mukesh-sharma.vercel.app",
};

// Homepage counters. Update these as the business grows.
// `label` is two words: shown on one line, or two where space is short.
export const stats = [
  {
    value: new Date().getFullYear() - business.foundedYear,
    suffix: "+",
    label: ["Experience", "Years"],
  },
  { value: 100, suffix: "+", label: ["Interior", "Projects"] },
  { value: 30, suffix: "+", label: ["Positive", "Reviews"] },
  { value: 97, suffix: "%", label: ["Happy", "Rate"] },
];

export const routes = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/projects", label: "Projects" },
  { path: "/gallery", label: "Gallery" },
  { path: "/about-us", label: "About Us" },
];

export const socialLinks = [
  {
    className: "bi bi-whatsapp",
    // wa.me needs the number without the leading "+"
    href: `https://wa.me/${business.phone.replace("+", "")}`,
    label: "WhatsApp",
  },
  {
    className: "bi bi-facebook",
    href: "https://www.facebook.com/vikasenterprises201",
    label: "Facebook",
  },
  {
    className: "bi bi-instagram",
    href: "https://www.instagram.com/vikas_enterprises201",
    label: "Instagram",
  },
  {
    className: "bi bi-threads",
    href: "https://www.threads.net/@vikas_enterprises201",
    label: "Threads",
  },
  {
    className: "bi bi-twitter-x",
    href: "https://twitter.com/vikas_enter201",
    label: "Twitter / X",
  },
];

export const contactLinks = [
  {
    className: "bi bi-geo-alt-fill",
    href: business.mapsUrl,
    label: "Address",
    text: business.address,
  },
  {
    className: "bi bi-telephone-fill",
    href: `tel:${business.phone}`,
    label: "Phone",
    text: business.phoneDisplay,
  },
  {
    className: "bi bi-envelope-at-fill",
    href: `mailto:${business.email}`,
    label: "Email",
    text: business.email,
  },
];

// Every service shown on the site: header menu, home page grid, services
// page, footer and the contact form's "service needed" list.
// `slug` is the anchor on /services (e.g. /services#modular-kitchen),
// `icon` is a Bootstrap Icons class, `featured` services get a large card
// on the home page, and `includes` is the checklist on the services page.
export const services = [
  {
    slug: "interior-designing",
    name: "Interior Designing",
    icon: "bi-palette2",
    featured: true,
    image: interiorDesignImage,
    description:
      "Transform your space with our expert interior designing services. From concept to completion, we'll bring your vision to life.",
    includes: [
      "Space planning & layouts",
      "Material, colour & finish selection",
      "Furniture & lighting design",
      "Homes, offices & shops",
    ],
  },
  {
    slug: "civil-work",
    name: "Civil Work",
    icon: "bi-bricks",
    image: civilWorkImage,
    description:
      "From building foundations to structural frameworks, we ensure that every project is completed to the highest standards.",
    includes: [
      "Masonry & wall alterations",
      "Plastering & waterproofing",
      "Bathroom & kitchen renovation",
      "Structural repairs",
    ],
  },
  {
    slug: "tiling-flooring",
    name: "Tiling & Flooring",
    icon: "bi-grid-3x3",
    image: tilingFlooringImage,
    description:
      "Enhance your space with our tiling and flooring solutions. Our experts will help you choose and install the perfect materials.",
    includes: [
      "Floor & wall tiling",
      "Vitrified, marble & granite",
      "Wooden & laminate flooring",
      "Bathroom & kitchen dado",
    ],
  },
  {
    slug: "electrical-work",
    name: "Electrical Work",
    icon: "bi-lightning-charge",
    image: electricalWorkImage,
    description:
      "Ensure the safety and functionality of your electrical systems with our professional services.",
    includes: [
      "Concealed wiring & rewiring",
      "Distribution boards & MCBs",
      "Lighting, fan & power points",
      "Earthing & safety checks",
    ],
  },
  {
    slug: "fabrication-work",
    name: "Fabrication Work",
    icon: "bi-nut",
    image: fabricationWorkImage,
    description:
      "Get custom metal parts or structural components with our fabrication work services, delivered on time and within budget.",
    includes: [
      "MS & SS grills and railings",
      "Gates & safety doors",
      "Window & balcony grills",
      "Structural frames & sheds",
    ],
  },
  {
    slug: "painting-work",
    name: "Painting Work",
    icon: "bi-paint-bucket",
    image: paintingWorkImage,
    description:
      "Refresh your walls or give your exterior a makeover with our professional painting services.",
    includes: [
      "Interior & exterior painting",
      "Texture & designer finishes",
      "Putty & surface preparation",
      "Wood polish & enamel",
    ],
  },
  {
    slug: "false-ceiling",
    name: "False Ceiling",
    icon: "bi-lamp",
    image: falseCeilingImage,
    description:
      "Achieve stunning architectural details with our false ceiling work services.",
    includes: [
      "Gypsum & POP ceilings",
      "Grid & PVC ceilings",
      "Cove & profile lighting",
      "Designer ceiling patterns",
    ],
  },
  {
    slug: "carpenter-work",
    name: "Carpenter Work",
    icon: "bi-hammer",
    image: carpenterWorkImage,
    description:
      "From furniture making to cabinetry, our skilled carpenters will bring your woodworking projects to life.",
    includes: [
      "Wardrobes & storage",
      "TV units & shelving",
      "Beds, tables & custom furniture",
      "Doors, frames & repairs",
    ],
  },
  {
    slug: "modular-kitchen",
    name: "Modular Kitchen",
    icon: "bi-cup-hot",
    image: modularKitchenImage,
    description:
      "Experience the convenience and functionality of a modular kitchen tailored to suit your lifestyle.",
    includes: [
      "L, U, parallel & island layouts",
      "Soft-close hardware & fittings",
      "Laminate, acrylic & PU finishes",
      "Countertops & appliance fitting",
    ],
  },
  {
    slug: "turnkey-contractor",
    name: "Turnkey Contractor",
    icon: "bi-key",
    featured: true,
    image: turnkeyContractorImage,
    description:
      "Sit back and relax while we manage every aspect of your project as your turnkey contractor.",
    includes: [
      "One point of contact",
      "Design, execution & supervision",
      "All trades coordinated",
      "Ready-to-move-in handover",
    ],
  },
];
