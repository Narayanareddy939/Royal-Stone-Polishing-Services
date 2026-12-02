export const BUSINESS = {
  name: "Ravinder Marble Polishing Services",
  category: "Professional Floor Refinishing Service",
  phoneDisplay: "97017 64928",
  phoneTel: "+919701764928",
  whatsapp: "919701764928",
  addressLines: [
    "H.NO, 8-1, 68/A/238,",
    "Vinayak Nagar Colony,",
    "Shaikpet, Shivaji Nagar,",
    "Hyderabad, Telangana 500104, India",
  ],
  rating: 4.9,
  reviewCount: 164,
  instagram: "https://www.instagram.com/ravinder_9603021757_call_hyd/",
  instagramHandle: "@ravinder_9603021757_call_hyd",
};

const ADDRESS_QUERY =
  "Ravinder Marble Polishing Services, Vinayak Nagar Colony, Shaikpet, Shivaji Nagar, Hyderabad, Telangana 500104";
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`;
export const GOOGLE_REVIEWS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`;

export const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Our Work" },
  { id: "reviews", label: "Reviews" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const img = (name) => ({
  src: `/images/${name}.webp`,
  srcSet: `/images/${name}-sm.webp 720w, /images/${name}.webp 1600w`,
});

const s = (title, image, desc, detail) => ({ id: title.toLowerCase().replace(/[^a-z]+/g, "-"), title, image, desc, detail });

export const MARBLE_SERVICES = [
  s("Marble Floor Polishing", "marble-chairs", "Lifts dullness and light scratches so your marble floor shines again.", "We grind, hone and polish the surface step by step, then buff it to a clear, even shine. Ideal for living rooms, halls and full homes."),
  s("Italian Marble Polishing", "white-curtain", "Gentle, careful polishing for delicate Italian marble.", "Italian marble is softer and needs patient handling. We use the right pads and polish to bring back its depth and natural veining."),
  s("Kota Stone Polishing", "stone-tiles", "Brings a smooth, fresh finish back to Kota stone floors.", "Kota stone gets rough and patchy with time. Grinding and polishing evens it out and gives it a smooth, cleaner look."),
  s("White Marble Polishing", "tex-white", "Restores the bright, clean look of white marble.", "We remove surface dullness and stains where possible, then polish so your white marble looks bright and fresh again."),
  s("Marble Crystallization Services", "hero-corridor", "A hard-wearing glossy finish for busy floors.", "Crystallization creates a glossy, protective surface layer that helps the floor keep its shine in high-traffic areas."),
  s("Marble Restoration Services", "beige-doorway", "Revives old, worn or damaged marble floors.", "For tired floors with scratches, dull patches or uneven areas. We assess the floor and restore it in stages to a renewed finish."),
  s("Marble Diamond Polishing", "tex-carrara", "Diamond pads for a deep, mirror-like shine.", "Diamond abrasive pads are used in progressive grits to smooth the surface and bring out a deep, reflective shine."),
  s("Granite Floor Polishing", "granite-tex", "Brings back the rich colour and gloss of granite.", "Granite is hard and needs the right equipment. Polishing brings back its colour, pattern and glossy look."),
  s("Marble Cleaning", "bath-white", "Safe cleaning that removes grime without harming the stone.", "We clean marble with stone-safe methods so dirt and grime are lifted without damaging the surface."),
  s("Marble Floor Grinding", "tex-grey", "Levels uneven tiles and removes deep scratches.", "Grinding flattens lippage between tiles and removes deeper marks, creating a smooth base for polishing."),
  s("Marble Floor Buffing", "lobby", "A quick buff to refresh the shine between polishes.", "Buffing brings back lustre on floors that are in good condition but have lost a little of their shine."),
  s("Marble Countertop Polishing", "granite-kitchen", "Polished, smooth kitchen and vanity countertops.", "We polish marble and stone countertops to remove dull marks and bring back a smooth, clean finish."),
  s("Mosaic Flooring Polishing", "mosaic", "Revives the colours and pattern of mosaic floors.", "Older mosaic floors can look faded. Polishing reveals the colours and pattern again with a smooth finish."),
  s("Marble Sanding", "checker", "Smooths rough or stained surfaces before polishing.", "Sanding removes the top worn layer of the stone, preparing it for honing and polishing."),
  s("Deep Floor Cleaning", "golden-hall", "Thorough cleaning that reaches deep into the floor.", "A detailed clean for floors with built-up dirt, including edges, corners and grout lines."),
  s("Residential Marble Polishing", "bath-gold", "Marble polishing for homes, villas and apartments.", "From one room to a full home, we polish your floors with care for your furniture and family space."),
  s("Commercial Marble Polishing", "office", "Polishing for offices, shops, lobbies and showrooms.", "We work on commercial floors of all sizes and can plan the work around your business needs."),
  s("Marble Maintenance Services", "black-desk", "Regular care to keep marble looking its best.", "Periodic cleaning and buffing helps your marble keep its shine longer between full polishes."),
];

export const CLEANING_SERVICES = [
  s("Deep Cleaning", "mopping", "A complete top-to-bottom clean for your space.", "A thorough clean of floors, surfaces, kitchens and bathrooms for a fresh, hygienic space."),
  s("Window Cleaning", "window", "Clear, streak-free windows and glass.", "We clean glass, frames and sills so more light comes into your home or office."),
  s("Mattress Cleaning", "mattress", "Fresher, cleaner mattresses at home.", "Mattress cleaning helps remove dust and surface stains for a fresher sleeping space."),
  s("Upholstery Cleaning", "sofa", "Refreshes sofas, chairs and fabric furniture.", "We clean fabric furniture to lift dust and everyday stains, leaving it looking and feeling fresher."),
  s("Office Cleaning", "office-glass", "Clean, tidy workspaces for your team.", "Cleaning for desks, floors, cabins and common areas, planned around your working hours."),
  s("Standard Cleaning", "hotel-room", "Everyday cleaning to keep your home neat.", "A regular clean of floors, surfaces and rooms to keep your home tidy and comfortable."),
  s("Moving-related Cleaning", "bath-grey", "Cleaning before you move in or after you move out.", "Get your old or new home cleaned so it is ready for handover or for your family to settle in."),
];

export const GALLERY_CATEGORIES = ["All", "Italian Marble", "Indian Marble", "Kota Stone", "Granite", "Restoration", "Cleaning"];

export const GALLERY = [
  { image: "white-curtain", category: "Italian Marble", title: "White Italian marble, sunlit room", ratio: "aspect-[3/4]" },
  { image: "hero-corridor", category: "Italian Marble", title: "Grey marble corridor with mirror shine", ratio: "aspect-[4/5]" },
  { image: "beige-doorway", category: "Indian Marble", title: "Beige marble entrance floor", ratio: "aspect-[4/3]" },
  { image: "granite-tex", category: "Granite", title: "Polished granite surface close-up", ratio: "aspect-square" },
  { image: "stone-tiles", category: "Kota Stone", title: "Stone tile floor pattern", ratio: "aspect-[4/5]" },
  { image: "marble-chairs", category: "Restoration", title: "Restored marble floor with seating", ratio: "aspect-[4/3]" },
  { image: "bath-grey", category: "Italian Marble", title: "Grey marble bathroom", ratio: "aspect-[3/4]" },
  { image: "mopping", category: "Cleaning", title: "Floor cleaning in a bright home", ratio: "aspect-[4/3]" },
  { image: "granite-kitchen", category: "Granite", title: "Granite kitchen countertop", ratio: "aspect-[4/5]" },
  { image: "lobby", category: "Restoration", title: "Glossy lobby floor", ratio: "aspect-[3/4]" },
  { image: "tex-carrara", category: "Indian Marble", title: "White marble surface detail", ratio: "aspect-square" },
  { image: "checker", category: "Kota Stone", title: "Two-tone stone floor", ratio: "aspect-[4/3]" },
  { image: "golden-hall", category: "Cleaning", title: "Clean, reflective hallway", ratio: "aspect-[4/5]" },
  { image: "bath-gold", category: "Indian Marble", title: "Marble wall and vanity", ratio: "aspect-[3/4]" },
];

export const REVIEWS = [
  { text: "Very good response and good work and people are dedicated." },
  { text: "Excellent work I feel very happy, Good service Good Quality, Highly Recommend." },
  { text: "It was a wonderful experience when we opted for home polishing service." },
];

export const AREAS = [
  "Banjara Hills", "Alwal", "Chanda Nagar", "Bolarum", "Gachibowli", "Kondapur", "Lingampally", "Miyapur",
  "Pragathi Nagar", "Tarnaka", "Hitech City", "Kompally", "Kukatpally", "Medchal", "Nacharam", "Shamirpet",
  "Uppal", "Manikonda", "Jubilee Hills", "Panjagutta", "Suncity", "Kokapet", "Nanakramguda", "Narsingi",
  "LB Nagar", "Attapur",
];

export const BENEFITS = [
  { title: "Professional polishing techniques", text: "Step-by-step grinding, honing and polishing matched to your stone." },
  { title: "Quality-focused workmanship", text: "Careful, detailed work on every room, edge and corner." },
  { title: "Residential & commercial", text: "Homes, apartments, villas, offices, shops and lobbies." },
  { title: "Multiple stone types", text: "Italian and Indian marble, Kota stone, granite and mosaic." },
  { title: "Free estimation", text: "Share your floor details and get a free estimate before work begins." },
  { title: "Customer-focused service", text: "Quick responses on WhatsApp and clear communication throughout." },
];
