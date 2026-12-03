export const BUSINESS = {
  name: "Royal Stone Polishing Services",
  category: "Marble and stone polishing",
  phoneDisplay: "7730851757",
  phoneTel: "+917730851757",
  whatsapp: "917730851757",
  email: "royalstonepolishingservies@gmail.com",
  addressLines: [
    "H.No. 8-3-229/D/39/1,",
    "Venkatgiri, Yousufguda,",
    "Hyderabad, Telangana 500045",
  ],
};

const ADDRESS_QUERY =
  "Royal Stone Polishing Services, H.No. 8-3-229/D/39/1, Venkatgiri, Yousufguda, Hyderabad, Telangana 500045";

export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`;

export const NAV = [
  { id: "home", label: "Home", path: "/" },
  { id: "services", label: "Services", path: "/services" },
  { id: "about", label: "About Us", path: "/about" },
  { id: "gallery", label: "Gallery", path: "/gallery" },
  { id: "contact", label: "Contact", path: "/contact" },
];

export const MARBLE_SERVICES = [
  {
    id: "marble-polishing",
    title: "Marble Polishing",
    image: "marble-chairs",
    heroImage: "marble-chairs",
    aboutImage: "white-curtain",
    desc: "Restore the natural shine and elegance of marble surfaces.",
    detail:
      "Careful honing and polishing refreshes marble's natural colour and veining. We assess each floor first and select a finish suited to the stone and its condition.",
  },
  {
    id: "granite-polishing",
    title: "Granite Polishing",
    image: "granite-tex",
    heroImage: "granite-tex",
    aboutImage: "black-counter",
    desc: "Enhance durability and bring out the rich finish of granite.",
    detail:
      "The right polishing sequence can restore depth and clarity to granite floors and counters. Our approach is tailored to the surface and the finish you want.",
  },
  {
    id: "floor-polishing",
    title: "Floor Polishing",
    image: "hero-corridor",
    heroImage: "lobby",
    aboutImage: "beige-doorway",
    desc: "Achieve a smooth, glossy, and long-lasting floor finish.",
    detail:
      "Stone floors are cleaned and polished with attention to the whole surface, including edges and high-traffic areas, for an even and refreshed appearance.",
  },
  {
    id: "marble-grinding",
    title: "Marble Grinding",
    image: "tex-grey",
    heroImage: "stone-tiles",
    aboutImage: "tex-carrara",
    desc: "Remove scratches, stains, and uneven surfaces.",
    detail:
      "Where a floor is uneven or deeply marked, grinding can prepare it for honing and polishing. The required work is determined after inspecting the stone.",
  },
  {
    id: "stone-restoration",
    title: "Stone Restoration",
    image: "lobby-gold",
    heroImage: "beige-doorway",
    aboutImage: "marble-chairs",
    desc: "Repair, clean, and bring back the original look of natural stone.",
    detail:
      "Stone restoration starts with understanding the material and its condition. We plan appropriate cleaning and finishing steps to improve its appearance.",
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Marble Polishing",
  "Granite Polishing",
  "Floor Polishing",
  "Grinding",
  "Restoration",
];

export const GALLERY = [
  { image: "white-curtain", category: "Marble Polishing", title: "Bright marble floor detail", ratio: "aspect-[4/3]" },
  { image: "marble-chairs", category: "Marble Polishing", title: "Polished marble interior", ratio: "aspect-[4/3]" },
  { image: "granite-tex", category: "Granite Polishing", title: "Dark granite surface", ratio: "aspect-[4/3]" },
  { image: "black-counter", category: "Granite Polishing", title: "Granite counter finish", ratio: "aspect-[4/3]" },
  { image: "lobby", category: "Floor Polishing", title: "Reflective stone lobby", ratio: "aspect-[4/3]" },
  { image: "hero-corridor", category: "Floor Polishing", title: "Marble corridor flooring", ratio: "aspect-[4/3]" },
  { image: "tex-grey", category: "Grinding", title: "Natural grey stone texture", ratio: "aspect-[4/3]" },
  { image: "stone-tiles", category: "Grinding", title: "Stone tile pattern", ratio: "aspect-[4/3]" },
  { image: "beige-doorway", category: "Restoration", title: "Warm stone entrance", ratio: "aspect-[4/3]" },
  { image: "lobby-gold", category: "Restoration", title: "Marble lobby interior", ratio: "aspect-[4/3]" },
  { image: "bath-grey", category: "Marble Polishing", title: "Grey marble interior", ratio: "aspect-[4/3]" },
  { image: "checker", category: "Restoration", title: "Two-tone stone floor", ratio: "aspect-[4/3]" },
  { image: "tex-carrara", category: "Marble Polishing", title: "Carrara marble detail", ratio: "aspect-[4/3]" },
];

export const BENEFITS = [
  { title: "Experienced Team", text: "Careful workmanship and attention to each stone surface." },
  { title: "Premium Equipment", text: "Professional tools selected for the material and finish." },
  { title: "Quality Materials", text: "Stone-appropriate products and considered techniques." },
  { title: "On-Time Service", text: "Clear communication about visits and the work schedule." },
];

export const AREAS = ["Venkatgiri", "Yousufguda", "Hyderabad"];
