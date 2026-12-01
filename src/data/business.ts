export const BUSINESS = {
  name: "Central Caterers & Decor'e",
  shortName: "Central Caterers",
  phoneDisplay: "+92 331 2477136",
  phoneHref: "tel:+923312477136",
  whatsappNumber: "923312477136",
  address:
    "Shop # 2, C/84, Cutchi Memon Cooperative Housing Society, Khokan CHS, Karachi, 74800, Pakistan.",
  shortAddress: "Cutchi Memon CHS, Khokan CHS, Karachi 74800",
  hours: "Monday – Sunday · 10:00 AM – 10:00 PM",
  googleRating: "5.0",
  googleReviewCount: 18,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Central+Caterers+Decore+Shop+2+C+84+Cutchi+Memon+Cooperative+Housing+Society+Khokan+CHS+Karachi+74800+Pakistan",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Cutchi%20Memon%20Cooperative%20Housing%20Society%20Khokan%20CHS%20Karachi%2074800%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed",
  facebookUrl:
    "https://www.facebook.com/search/top/?q=Central%20Caterers%20%26%20Decor%27e%20Karachi",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroBanquet: "/src/assets/images/hero_wedding_banquet_1796151552045.jpg",
  decorStage: "/src/assets/images/decor_floral_stage_1796151550044.jpg",
  cateringFeast: "/src/assets/images/catering_mughlai_feast_1796151550626.jpg",
  corporateGala: "/src/assets/images/event_corporate_gala_1796151553272.jpg",
  birthdayAnniversary:
    "/src/assets/images/celebration_birthday_anniversary_1796151552565.jpg",
  liveBbq: "/src/assets/images/live_bbq_hospitality_1796151552482.jpg",
};

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
  whatsappMessage: string;
  ctaLabel: string;
}

export const SERVICES: ServiceCategory[] = [
  {
    id: "decoration",
    index: "01",
    title: "Event Decoration",
    subtitle: "Floral Stages, Ambient Lighting & Bespoke Styling",
    description:
      "Architectural backdrops, fresh seasonal florals, crystal chandeliers, and tailored color palettes crafted to match the scale and mood of your venue.",
    image: IMAGES.decorStage,
    imageAlt:
      "Deep burgundy and ivory floral wedding and engagement stage decoration by Central Caterers & Decor'e",
    items: [
      "Wedding decorations",
      "Engagement decorations",
      "Anniversary decorations",
      "Birthday decorations",
      "Theme party decorations",
      "Baby shower decorations",
    ],
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I am interested in your wedding catering and decoration services. Please share the details.",
    ctaLabel: "Enquire About Décor on WhatsApp",
  },
  {
    id: "catering",
    index: "02",
    title: "Catering Services",
    subtitle: "Authentic Pakistani, Mughlai, Live BBQ & Continental Cuisine",
    description:
      "Prepared fresh with hand-selected spices and premium ingredients, served across gleaming copper chafing buffets and live culinary counters.",
    image: IMAGES.cateringFeast,
    imageAlt:
      "Authentic Pakistani Mughlai biryani, qorma, and seekh kabab buffet presentation in hammered copper handis",
    items: [
      "Wedding catering",
      "Corporate catering",
      "Buffet arrangements",
      "Pakistani cuisine",
      "BBQ and live cooking",
      "Biryani and daig services",
      "Mughlai food",
      "Continental menus",
      "Family gathering catering",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about your catering services and menu options.",
    ctaLabel: "Enquire About Catering on WhatsApp",
  },
  {
    id: "management",
    index: "03",
    title: "Event Management",
    subtitle: "End-to-End Venue Coordination Across Karachi",
    description:
      "Structured scheduling, seating layouts, hospitality staffing, sound and lighting production, and seamless on-site supervision for indoor and coastal venues.",
    image: IMAGES.corporateGala,
    imageAlt:
      "Upscale corporate gala dinner and banquet marquee setup coordinated in Karachi",
    items: [
      "Corporate and conference events",
      "School events",
      "Children's parties",
      "Retirement parties",
      "Family celebrations",
      "Outdoor events and beach gatherings",
    ],
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I am interested in your event management packages. Please share your availability and details.",
    ctaLabel: "Plan Your Event on WhatsApp",
  },
];

export interface OccasionQuickLink {
  label: string;
  summary: string;
  whatsappMessage: string;
}

export const OCCASION_QUICK_LINKS: OccasionQuickLink[] = [
  {
    label: "Wedding Packages",
    summary: "Baraat, Walima, Mehndi & Nikkah full-service coordination",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I am interested in your wedding catering and decoration services. Please share the details.",
  },
  {
    label: "Birthday Party Arrangements",
    summary: "Custom themed setups, cake tables & family buffet menus",
    whatsappMessage:
      "Hello, I am interested in your birthday party arrangements. Please share your packages and details.",
  },
  {
    label: "Corporate & Daig Catering",
    summary: "Conferences, office lunches, live BBQ & traditional daigs",
    whatsappMessage:
      "Hello, I would like to enquire about your catering services and menu options.",
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Wedding Events",
  "Birthday Parties",
  "Engagement Events",
  "Anniversary Celebrations",
  "Event Decorations",
  "Catering and Food Presentation",
  "Corporate Events",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  aspect: "landscape" | "portrait" | "square";
  image: string;
  objectPosition?: string;
  whatsappMessage: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-wedding-ballroom",
    title: "Grand Ballroom Reception & Banquet",
    category: "Wedding Events",
    caption:
      "Full banquet seating with deep burgundy and champagne linens beneath crystal chandeliers and floral stage framing.",
    aspect: "landscape",
    image: IMAGES.heroBanquet,
    objectPosition: "center center",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I am interested in your wedding catering and decoration services. Please share the details.",
  },
  {
    id: "gal-engagement-stage",
    title: "Burgundy & Ivory Archway Stage",
    category: "Engagement Events",
    caption:
      "Symmetrical champagne gold arches, cascaded ivory draping, and fresh rose aisle arrangements.",
    aspect: "portrait",
    image: IMAGES.decorStage,
    objectPosition: "center center",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I would like details for an engagement stage and catering setup.",
  },
  {
    id: "gal-mughlai-spread",
    title: "Hammered Copper Mughlai Buffet",
    category: "Catering and Food Presentation",
    caption:
      "Aromatic saffron biryani, almond qorma, and charcoal-grilled seekh kababs presented in traditional copper vessels.",
    aspect: "square",
    image: IMAGES.cateringFeast,
    objectPosition: "center center",
    whatsappMessage:
      "Hello, I would like to enquire about your catering services and menu options.",
  },
  {
    id: "gal-anniversary-table",
    title: "Candlelit Milestone & Cake Showcase",
    category: "Anniversary Celebrations",
    caption:
      "Intimate family dining table dressed with brass taper holders, ivory blooms, and tiered celebration centerpiece.",
    aspect: "landscape",
    image: IMAGES.birthdayAnniversary,
    objectPosition: "center center",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I am planning an anniversary celebration and would like to know your packages.",
  },
  {
    id: "gal-corporate-marquee",
    title: "Executive Gala & Conference Dining",
    category: "Corporate Events",
    caption:
      "Structured round-table dining, formal hospitality service, and stage AV layout inside an air-conditioned marquee.",
    aspect: "landscape",
    image: IMAGES.corporateGala,
    objectPosition: "center center",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I would like to enquire about corporate event management and catering.",
  },
  {
    id: "gal-live-bbq-coast",
    title: "Live Coastal Charcoal BBQ Station",
    category: "Catering and Food Presentation",
    caption:
      "Freshly skewered malai boti and seekh kababs served straight off glowing embers at an outdoor Karachi evening gathering.",
    aspect: "portrait",
    image: IMAGES.liveBbq,
    objectPosition: "center center",
    whatsappMessage:
      "Hello, I would like to enquire about your live BBQ and outdoor catering arrangements.",
  },
  {
    id: "gal-birthday-styling",
    title: "Champagne Gold Balloon & Floral Arch",
    category: "Birthday Parties",
    caption:
      "Warm celebratory styling featuring metallic champagne arches, fresh floral runners, and curated dessert presentation.",
    aspect: "square",
    image: IMAGES.birthdayAnniversary,
    objectPosition: "left center",
    whatsappMessage:
      "Hello, I am interested in your birthday party arrangements. Please share your packages and details.",
  },
  {
    id: "gal-floral-aisle",
    title: "Marble Aisle & Stage Floral Sculpting",
    category: "Event Decorations",
    caption:
      "Dense fresh floral borders, lantern walkways, and layered drapery designed for formal reception entrances.",
    aspect: "landscape",
    image: IMAGES.decorStage,
    objectPosition: "center bottom",
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I would like to enquire about your custom floral event decorations.",
  },
];

export interface VideoReelScene {
  image: string;
  caption: string;
  subcaption: string;
}

export interface VideoReel {
  id: string;
  title: string;
  category: string;
  durationSeconds: number;
  durationLabel: string;
  thumbnail: string;
  description: string;
  scenes: VideoReelScene[];
  whatsappMessage: string;
}

export const VIDEO_REELS: VideoReel[] = [
  {
    id: "reel-wedding-highlights",
    title: "Wedding Reception & Floral Stage Highlights",
    category: "Event Highlight Video",
    durationSeconds: 18,
    durationLabel: "00:18",
    thumbnail: IMAGES.heroBanquet,
    description:
      "Walk through our signature ballroom lighting, burgundy-and-ivory floral stage craftsmanship, and guest banquet settings.",
    scenes: [
      {
        image: IMAGES.heroBanquet,
        caption: "Grand Ballroom Reception",
        subcaption: "Crystal chandeliers, candlelight & formal banquet service",
      },
      {
        image: IMAGES.decorStage,
        caption: "Custom Stage Craftsmanship",
        subcaption: "Champagne gold lattice arches & fresh floral borders",
      },
      {
        image: IMAGES.birthdayAnniversary,
        caption: "Intimate Family Moments",
        subcaption: "Tailored table styling for every celebration milestone",
      },
    ],
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I saw your wedding highlight reel and would like to enquire about wedding packages.",
  },
  {
    id: "reel-culinary-prep",
    title: "Live Charcoal BBQ & Mughlai Buffet Preparation",
    category: "Food Preparation & Catering Video",
    durationSeconds: 18,
    durationLabel: "00:18",
    thumbnail: IMAGES.liveBbq,
    description:
      "From sizzling seaside BBQ skewers over glowing charcoal to steaming saffron biryani served in hammered copper handis.",
    scenes: [
      {
        image: IMAGES.liveBbq,
        caption: "Live Charcoal Grill Stations",
        subcaption: "Freshly grilled malai boti & seekh kababs prepared on-site",
      },
      {
        image: IMAGES.cateringFeast,
        caption: "Copper Daig & Mughlai Service",
        subcaption: "Saffron basmati biryani, slow-cooked qorma & tandoori naan",
      },
      {
        image: IMAGES.corporateGala,
        caption: "Uniformed Hospitality Service",
        subcaption: "Attentive table coordination for large & intimate gatherings",
      },
    ],
    whatsappMessage:
      "Hello, I saw your catering preparation video and would like to enquire about your menu options and live BBQ rates.",
  },
  {
    id: "reel-corporate-outdoor",
    title: "Corporate Galas & Outdoor Karachi Gatherings",
    category: "Event Production Reel",
    durationSeconds: 18,
    durationLabel: "00:18",
    thumbnail: IMAGES.corporateGala,
    description:
      "See how our operations team transforms marquees and coastal grounds for corporate conferences, school functions, and family nights.",
    scenes: [
      {
        image: IMAGES.corporateGala,
        caption: "Structured Marquee Dining",
        subcaption: "Clean sightlines, crisp linens & synchronized dinner service",
      },
      {
        image: IMAGES.liveBbq,
        caption: "Karachi Coastal & Lawn Setups",
        subcaption: "Warm string lighting and outdoor kitchen logistics",
      },
      {
        image: IMAGES.heroBanquet,
        caption: "Complete Under-One-Roof Execution",
        subcaption: "Decor, catering, and guest flow handled by one dedicated team",
      },
    ],
    whatsappMessage:
      "Hello Central Caterers & Decor'e, I would like to discuss event management for an upcoming corporate or outdoor event.",
  },
];

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: "01",
    title: "Complete Catering and Décor Solutions",
    description:
      "Eliminate the stress of coordinating multiple vendors. Culinary production, floral architecture, lighting, and seating flow are delivered by a single unified team.",
  },
  {
    index: "02",
    title: "Beautiful Event Arrangements",
    description:
      "Every stage, entrance walkway, and dining table is styled around your chosen color story—blending timeless Pakistani elegance with refined contemporary finishes.",
  },
  {
    index: "03",
    title: "Quality Food and Presentation",
    description:
      "From aromatic Karachi biryani and royal Mughlai qorma to live charcoal BBQ and continental spreads, dishes are served hot in immaculate copper and brass chafers.",
  },
  {
    index: "04",
    title: "Professional Event Planning",
    description:
      "Experienced floor supervisors manage setup timelines, buffet replenishment, and hospitality etiquette so hosts can stay present with their guests.",
  },
  {
    index: "05",
    title: "Multiple Event Categories",
    description:
      "Whether hosting a grand 600-guest Walima, a corporate annual dinner, a school ceremony, or a cozy family anniversary, every scale receives equal care.",
  },
  {
    index: "06",
    title: "Service Across Karachi and Nearby Areas",
    description:
      "Operating from Cutchi Memon CHS, we reliably serve Bahadurabad, PECHS, Clifton, DHA, North Nazimabad, Gulshan, and coastal venues across Karachi.",
  },
];
