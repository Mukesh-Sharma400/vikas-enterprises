// Photos of our work. To add one, put the .webp file in public/assets, import
// it below and add an entry to `photos` and `gallery`; it then shows on the
// Gallery page. The home page picks five of them by name (see pages.js).

import livingRoom from "#/gallery-living-room.webp";
import wardrobe from "#/gallery-wardrobe.webp";
import tvUnit from "#/gallery-tv-unit.webp";
import bedroom from "#/gallery-bedroom.webp";
import bedroomStorage from "#/gallery-bedroom-storage.webp";
import masterBedroom from "#/gallery-master-bedroom.webp";
import bedroomWoodwork from "#/gallery-bedroom-woodwork.webp";
import bedroomWardrobeWindow from "#/gallery-bedroom-wardrobe-window.webp";
import wardrobeWall from "#/gallery-wardrobe-wall.webp";
import diningRoom from "#/gallery-dining-room.webp";
import whiteKitchen from "#/gallery-white-kitchen.webp";
import modularKitchen from "#/gallery-modular-kitchen.webp";
import galleyKitchen from "#/gallery-galley-kitchen.webp";
import bathroom from "#/gallery-bathroom.webp";
import bathroomVanity from "#/gallery-bathroom-vanity.webp";
import mainDoor from "#/gallery-main-door.webp";
import entranceLobby from "#/gallery-entrance-lobby.webp";
import lobbyShoeCabinet from "#/gallery-lobby-shoe-cabinet.webp";
import hallway from "#/gallery-hallway.webp";
import displayNiche from "#/gallery-display-niche.webp";
import falseCeiling from "#/gallery-false-ceiling.webp";
import ceilingDetail from "#/gallery-ceiling-detail.webp";
import conferenceRoom from "#/gallery-conference-room.webp";
import officeCabin from "#/gallery-office-cabin.webp";
import officeCabinets from "#/gallery-office-cabinets.webp";
import officeWorkstations from "#/gallery-office-workstations.webp";
import officeCorridor from "#/gallery-office-corridor.webp";

// `room` groups photos into the filters on the Gallery page
const LIVING = "Living & dining";
const BEDROOM = "Bedroom";
const KITCHEN = "Kitchen";
const BATHROOM = "Bathroom";
const ENTRANCE = "Entrance & hallway";
const CEILING = "False ceiling";
const OFFICE = "Office";

export const photos = {
  livingRoom: {
    image: livingRoom,
    alt: "Living room with lounge seating and bookshelf",
    room: LIVING,
  },
  tvUnit: {
    image: tvUnit,
    alt: "Living room TV unit with open shelving",
    room: LIVING,
  },
  diningRoom: {
    image: diningRoom,
    alt: "Dining room with an oval dining table",
    room: LIVING,
  },
  wardrobe: {
    image: wardrobe,
    alt: "Bedroom with floor-to-ceiling wardrobe",
    room: BEDROOM,
  },
  bedroom: {
    image: bedroom,
    alt: "Bedroom with upholstered headboard and wardrobe",
    room: BEDROOM,
  },
  bedroomStorage: {
    image: bedroomStorage,
    alt: "Bedroom with overhead storage and curtains",
    room: BEDROOM,
  },
  masterBedroom: {
    image: masterBedroom,
    alt: "Master bedroom with a cushioned headboard",
    room: BEDROOM,
  },
  bedroomWoodwork: {
    image: bedroomWoodwork,
    alt: "Bedroom wardrobe and woodwork in progress",
    room: BEDROOM,
  },
  bedroomWardrobeWindow: {
    image: bedroomWardrobeWindow,
    alt: "Bedroom with wooden wardrobes by the window",
    room: BEDROOM,
  },
  wardrobeWall: {
    image: wardrobeWall,
    alt: "Full-height wooden wardrobe wall",
    room: BEDROOM,
  },
  whiteKitchen: {
    image: whiteKitchen,
    alt: "White L-shaped modular kitchen",
    room: KITCHEN,
  },
  modularKitchen: {
    image: modularKitchen,
    alt: "Modular kitchen with wooden cabinets",
    room: KITCHEN,
  },
  galleyKitchen: {
    image: galleyKitchen,
    alt: "Galley kitchen with a lit false ceiling",
    room: KITCHEN,
  },
  bathroom: {
    image: bathroom,
    alt: "Bathroom with marble walls and ceiling lights",
    room: BATHROOM,
  },
  bathroomVanity: {
    image: bathroomVanity,
    alt: "Bathroom vanity with a mirror cabinet",
    room: BATHROOM,
  },
  mainDoor: {
    image: mainDoor,
    alt: "Wooden main door with a decorative grille",
    room: ENTRANCE,
  },
  entranceLobby: {
    image: entranceLobby,
    alt: "Entrance lobby with a lit wooden door",
    room: ENTRANCE,
  },
  lobbyShoeCabinet: {
    image: lobbyShoeCabinet,
    alt: "Entrance lobby with a shoe cabinet",
    room: ENTRANCE,
  },
  hallway: {
    image: hallway,
    alt: "Hallway leading to a room with shelving",
    room: ENTRANCE,
  },
  displayNiche: {
    image: displayNiche,
    alt: "Lit display niche with a flower vase",
    room: ENTRANCE,
  },
  falseCeiling: {
    image: falseCeiling,
    alt: "False ceiling with coloured LED lighting",
    room: CEILING,
  },
  ceilingDetail: {
    image: ceilingDetail,
    alt: "Ceiling and wall panelling detail",
    room: CEILING,
  },
  conferenceRoom: {
    image: conferenceRoom,
    alt: "Office conference room",
    room: OFFICE,
  },
  officeCabin: {
    image: officeCabin,
    alt: "Office cabin with patterned wall panelling",
    room: OFFICE,
  },
  officeCabinets: {
    image: officeCabinets,
    alt: "Office storage cabinets",
    room: OFFICE,
  },
  officeWorkstations: {
    image: officeWorkstations,
    alt: "Open-plan office workstations",
    room: OFFICE,
  },
  officeCorridor: {
    image: officeCorridor,
    alt: "Office corridor with wooden panelling",
    room: OFFICE,
  },
};

// Order shown on the Gallery page, mixing rooms so "All" has variety near the
// top. The filters on the Gallery page follow the order rooms first appear.
export const gallery = [
  photos.livingRoom,
  photos.masterBedroom,
  photos.whiteKitchen,
  photos.bathroom,
  photos.mainDoor,
  photos.tvUnit,
  photos.falseCeiling,
  photos.officeCabin,
  photos.wardrobe,
  photos.modularKitchen,
  photos.diningRoom,
  photos.displayNiche,
  photos.bedroomWoodwork,
  photos.bathroomVanity,
  photos.conferenceRoom,
  photos.bedroom,
  photos.ceilingDetail,
  photos.galleyKitchen,
  photos.entranceLobby,
  photos.bedroomWardrobeWindow,
  photos.officeCabinets,
  photos.bedroomStorage,
  photos.lobbyShoeCabinet,
  photos.wardrobeWall,
  photos.officeWorkstations,
  photos.hallway,
  photos.officeCorridor,
];
