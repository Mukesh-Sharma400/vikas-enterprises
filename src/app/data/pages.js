// Page copy: titles, search descriptions, headings and body text, by page.
// Business details, navigation, services and stats live in site.js.

import aboutUsImage from "#/about-us.webp";
import { business } from "./site";
import { photos } from "./gallery";

const servicesDescription =
  "Dive into the realm of excellence with our tailored services, meticulously crafted for every space and vision. Discover the unparalleled quality of our offerings.";

export const homePage = {
  hero: {
    eyebrow: "Interiors & renovation · Navi Mumbai",
    // The part in `headingAccent` is shown in italic brand blue
    heading: "Elevating spaces,",
    headingAccent: "crafting dreams.",
    description:
      "We specialize in transforming visions into reality. From design to the last coat of paint, every trade your home or office needs, handled by one team.",
    badge: `Best Interior Firm Since ${business.foundedYear} • `,
    imageAlt: "Bright living room with a blue sofa, armchair and indoor plants",
    // Floating card on the hero image
    highlight: {
      title: "Turnkey projects",
      text: "Design to handover, one point of contact",
    },
  },
  // Steps of a typical project; `services` are names from site.js
  process: {
    smallHeading: "How We Work",
    heading: "From first visit to final handover",
    description:
      "As a turnkey contractor we bring every trade under one roof, so your project moves from one stage to the next without you chasing different vendors.",
    steps: [
      {
        title: "Consultation & site visit",
        text: "We visit your space, understand how you live or work, and discuss your budget and timeline.",
        services: ["Interior Designing"],
      },
      {
        title: "Design & estimate",
        text: "Layouts, materials and finishes are finalised, with a clear, itemised quote before work starts.",
        services: ["Interior Designing", "Modular Kitchen"],
      },
      {
        title: "Build & install",
        text: "Our teams take care of the groundwork, services and woodwork in the right order.",
        services: [
          "Civil Work",
          "Electrical Work",
          "Tiling & Flooring",
          "False Ceiling",
          "Carpenter Work",
          "Fabrication Work",
        ],
      },
      {
        title: "Finish & handover",
        text: "Painting, final fittings and a clean-up, then a walkthrough before we hand over the keys.",
        services: ["Painting Work", "Turnkey Contractor"],
      },
    ],
  },
  about: {
    smallHeading: "About Us",
    heading: "Modernity paired with the beauty of simplicity.",
    description:
      "Vikas Enterprises is a team of skilled interior designers with a knack for seeing the world in a beautiful light. Our expertise allows us to transform spaces into captivating environments that reflect our unique style and perspective, delighting all who encounter our work.",
    image: aboutUsImage,
    imageAlt: "Living space designed by Vikas Enterprises",
    highlights: [
      {
        icon: "bi-house-check",
        title: `Trusted since ${business.foundedYear}`,
        text: "Decades of renovation work across Ghansoli and Navi Mumbai.",
      },
      {
        icon: "bi-grid-1x2",
        title: "10 services, one team",
        text: "Design, civil, electrical, woodwork and finishing under one roof.",
      },
      {
        icon: "bi-key",
        title: "Turnkey delivery",
        text: "One point of contact from the first visit to the final handover.",
      },
      {
        icon: "bi-chat-dots",
        title: "Easy to reach",
        text: "Call, WhatsApp or email us and talk directly to the people doing the work.",
      },
    ],
  },
  services: {
    smallHeading: "Services",
    heading: "Everything your space needs, under one roof",
    description: servicesDescription,
  },
  gallery: {
    smallHeading: "Gallery",
    heading: "Take a Look at Our Recent Projects",
    description:
      "Explore a collection of our recent projects, each telling a unique story of creativity and craftsmanship. Immerse yourself in our visual showcase of innovation.",
    // `area` is the image's position in the gallery grid (see Gallery.js)
    images: [
      { area: "Column1", ...photos.livingRoom },
      { area: "Column21", ...photos.wardrobe },
      { area: "Column22", ...photos.tvUnit },
      { area: "Column31", ...photos.bedroom },
      { area: "Column32", ...photos.bedroomStorage },
    ],
  },
};

export const servicesPage = {
  title: "Services",
  metaDescription:
    "Interior designing, civil work, tiling & flooring, electrical, fabrication, painting, false ceiling, carpentry, modular kitchens and turnkey contracting in Navi Mumbai.",
  heading: "Our Services",
  description:
    "Ten specialist services that cover a renovation from start to finish. Pick one, or let us handle the whole project as your turnkey contractor.",
};

export const projectsPage = {
  title: "Projects",
  metaDescription:
    "Recent interior design and renovation projects by Vikas Enterprises across Navi Mumbai.",
};

export const galleryPage = {
  title: "Gallery",
  metaDescription:
    "Photos of living rooms, bedrooms, kitchens, bathrooms, ceilings and offices designed and built by Vikas Enterprises in Navi Mumbai.",
  heading: "Gallery",
  description:
    "A look at spaces we've designed and built: homes and offices, from living rooms and kitchens to wardrobes, ceilings and bathrooms.",
};

export const aboutUsPage = {
  title: "About Us",
  metaDescription: `Learn about Vikas Enterprises, an interior design and renovation firm serving Navi Mumbai since ${business.foundedYear}.`,
  heading: "About Us",
  description: `An interiors and renovation firm from Ghansoli, building homes and offices across Navi Mumbai since ${business.foundedYear}.`,
  // Opening card, in place of a founder profile
  intro: {
    smallHeading: `Est. ${business.foundedYear} · ${business.address}`,
    heading: "One team for every part of your renovation",
    description: `${business.description} Today our designers, civil teams, electricians, carpenters and finishers work together, so your project has one plan, one quote and one point of contact.`,
  },
  story: {
    smallHeading: "Our Story",
    heading: "How we started",
    description: `Vikas Enterprises was founded in ${business.foundedYear} in Ghansoli, Navi Mumbai. Over the years we have grown from renovation work into a complete interiors and turnkey contracting firm, bringing every trade a home or office needs under one roof.`,
    photo: photos.livingRoom,
  },
  mission: {
    smallHeading: "What We Want To Achieve",
    heading: "Our mission",
    description:
      "To make renovation simple and stress-free: a clear estimate, quality materials and skilled workmanship, delivered by one accountable team. Every space we work on should feel like it was made for the people who use it.",
    photo: photos.bedroom,
  },
  highlights: {
    smallHeading: "Why Choose Us",
    heading: "What working with us is like",
  },
};

export const workInProgress = {
  message: "This page is on its way",
  description:
    "We're putting the finishing touches on this page. Meanwhile, explore our services or get in touch for a free quote.",
};

// Call-to-action panel above the footer
export const callToAction = {
  heading: "Ready to build your dream home?",
  description:
    "Tell us about your space. We'll visit, understand what you need and share a clear quote, with no obligation.",
};

export const footer = {
  servicesHeading: "Services",
  pagesHeading: "Company",
  contactHeading: "Contact",
};
