// Page copy: titles, search descriptions, headings and body text, by page.
// Business details, navigation, services and stats live in site.js.

import aboutUsImage from "#/about-us.webp";
import galleryLivingRoom from "#/gallery-living-room.webp";
import galleryWardrobe from "#/gallery-wardrobe.webp";
import galleryBedroom from "#/gallery-bedroom.webp";
import galleryBedroomStorage from "#/gallery-bedroom-storage.webp";
import galleryTvUnit from "#/gallery-tv-unit.webp";
import { business } from "./site";

const servicesDescription =
  "Dive into the realm of excellence with our tailored services, meticulously crafted for every space and vision. Discover the unparalleled quality of our offerings.";

export const homePage = {
  hero: {
    heading: "Elevating Spaces Crafting Dreams",
    description:
      "We specialize in transforming visions into reality. Explore our innovative interior and architectural work.",
    badge: `Best Interior Firm Since ${business.foundedYear} •`,
  },
  about: {
    smallHeading: "About Us",
    heading: "Modernity paired with the beauty of simplicity.",
    description:
      "Vikas Enterprises is a team of skilled interior designers with a knack for seeing the world in a beautiful light. Our expertise allows us to transform spaces into captivating environments that reflect our unique style and perspective, delighting all who encounter our work.",
    image: aboutUsImage,
  },
  services: {
    smallHeading: "Services",
    heading: "Our Best Services",
    description: servicesDescription,
  },
  gallery: {
    smallHeading: "Gallery",
    heading: "Take a Look at Our Recent Projects",
    description:
      "Explore a collection of our recent projects, each telling a unique story of creativity and craftsmanship. Immerse yourself in our visual showcase of innovation.",
    // `area` is the image's position in the gallery grid (see Gallery.js)
    images: [
      {
        area: "Column1",
        image: galleryLivingRoom,
        alt: "Living room with lounge seating and bookshelf",
      },
      {
        area: "Column21",
        image: galleryWardrobe,
        alt: "Bedroom with floor-to-ceiling wardrobe",
      },
      {
        area: "Column22",
        image: galleryTvUnit,
        alt: "Living room TV unit with open shelving",
      },
      {
        area: "Column31",
        image: galleryBedroom,
        alt: "Bedroom with upholstered headboard and wardrobe",
      },
      {
        area: "Column32",
        image: galleryBedroomStorage,
        alt: "Bedroom with overhead storage and curtains",
      },
    ],
  },
};

export const servicesPage = {
  title: "Services",
  metaDescription:
    "Interior designing, civil work, tiling & flooring, electrical, fabrication, painting, false ceiling, carpentry, modular kitchens and turnkey contracting in Navi Mumbai.",
  heading: "Services",
  description: servicesDescription,
};

export const projectsPage = {
  title: "Projects",
  metaDescription:
    "Recent interior design and renovation projects by Vikas Enterprises across Navi Mumbai.",
};

export const galleryPage = {
  title: "Gallery",
  metaDescription:
    "Photos of interiors, kitchens, ceilings and renovations completed by Vikas Enterprises in Navi Mumbai.",
};

export const aboutUsPage = {
  title: "About Us",
  metaDescription: `Learn about Vikas Enterprises, an interior design and renovation firm serving Navi Mumbai since ${business.foundedYear}.`,
};

export const workInProgress = {
  message: "Page Is Under Development",
};

export const footer = {
  contactHeading: "Ready To Build Your Dream Home?",
  servicesHeading: "Services",
  pagesHeading: "Pages",
};
