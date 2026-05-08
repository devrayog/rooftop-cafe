// src/lib/config.ts
// Central config — reads every env variable
// All site content comes from here

const e = (key: string, fallback = '') =>
  process.env[key] ?? fallback;

export const site = {
  name: e('NEXT_PUBLIC_SITE_NAME', 'The Sky Garden'),
  tagline: e('NEXT_PUBLIC_SITE_TAGLINE', 'Dine Above The City'),
  description: e('NEXT_PUBLIC_SITE_DESCRIPTION'),
  url: e('NEXT_PUBLIC_SITE_URL', 'https://yoursite.com'),
  established: e('NEXT_PUBLIC_ESTABLISHED_YEAR', '2019'),
  city: e('NEXT_PUBLIC_CITY', 'Mumbai'),
};

export const brand = {
  logo: e('NEXT_PUBLIC_LOGO_URL'),
  favicon: e('NEXT_PUBLIC_FAVICON_URL', '/favicon.ico'),
  ogImage: e('NEXT_PUBLIC_OG_IMAGE_URL'),
  colors: {
    primary: e('NEXT_PUBLIC_COLOR_PRIMARY', '#D4A853'),
    secondary: e('NEXT_PUBLIC_COLOR_SECONDARY', '#1A1A2E'),
    accent: e('NEXT_PUBLIC_COLOR_ACCENT', '#E8650A'),
    bg: e('NEXT_PUBLIC_COLOR_BG', '#0D0D1A'),
    text: e('NEXT_PUBLIC_COLOR_TEXT', '#F5F0E8'),
  },
};

export const contact = {
  phone: e('NEXT_PUBLIC_PHONE', '+91 98765 43210'),
  phoneDisplay: e('NEXT_PUBLIC_PHONE_DISPLAY', '+91 98765 43210'),
  email: e('NEXT_PUBLIC_EMAIL', 'hello@theskygarden.in'),
  whatsappNumber: e('NEXT_PUBLIC_WHATSAPP_NUMBER', '919876543210'),
  whatsappMessage: e('NEXT_PUBLIC_WHATSAPP_MESSAGE', "Hi! I'd like to make a reservation."),
  address: e('NEXT_PUBLIC_ADDRESS', '14th Floor, Skyline Tower, Bandra West, Mumbai'),
  mapsEmbed: e('NEXT_PUBLIC_GOOGLE_MAPS_EMBED'),
  mapsLink: e('NEXT_PUBLIC_GOOGLE_MAPS_LINK'),
};

export const hours = {
  weekdayLabel: e('NEXT_PUBLIC_HOURS_LABEL_WEEKDAY', 'Mon – Thu'),
  weekday: e('NEXT_PUBLIC_HOURS_WEEKDAY', '12:00 PM – 11:30 PM'),
  weekendLabel: e('NEXT_PUBLIC_HOURS_LABEL_WEEKEND', 'Fri – Sun'),
  weekend: e('NEXT_PUBLIC_HOURS_WEEKEND', '11:00 AM – 12:00 AM'),
  closedDay: e('NEXT_PUBLIC_CLOSED_DAY', ''),
};

export const announcements = [
  { text: e('NEXT_PUBLIC_ANNOUNCEMENT_1'), link: e('NEXT_PUBLIC_ANNOUNCEMENT_1_LINK', '/') },
  { text: e('NEXT_PUBLIC_ANNOUNCEMENT_2'), link: e('NEXT_PUBLIC_ANNOUNCEMENT_2_LINK', '/') },
  { text: e('NEXT_PUBLIC_ANNOUNCEMENT_3'), link: e('NEXT_PUBLIC_ANNOUNCEMENT_3_LINK', '/') },
].filter(a => a.text);

export const hero = {
  images: [
    e('NEXT_PUBLIC_HERO_IMAGE_1'),
    e('NEXT_PUBLIC_HERO_IMAGE_2'),
    e('NEXT_PUBLIC_HERO_IMAGE_3'),
  ].filter(Boolean),
  label: e('NEXT_PUBLIC_HERO_LABEL', "Mumbai's Most Celebrated Rooftop"),
  headline1: e('NEXT_PUBLIC_HERO_HEADLINE_1', 'Where The City'),
  headline2: e('NEXT_PUBLIC_HERO_HEADLINE_2', 'Becomes Your View'),
  sub: e('NEXT_PUBLIC_HERO_SUB'),
  btn1Text: e('NEXT_PUBLIC_HERO_BTN1_TEXT', 'Reserve a Table'),
  btn1Link: e('NEXT_PUBLIC_HERO_BTN1_LINK', '/reservations'),
  btn2Text: e('NEXT_PUBLIC_HERO_BTN2_TEXT', 'View Menu'),
  btn2Link: e('NEXT_PUBLIC_HERO_BTN2_LINK', '/menu'),
};

export const stats = [
  { number: e('NEXT_PUBLIC_STAT1_NUMBER', '4.9'), label: e('NEXT_PUBLIC_STAT1_LABEL', 'Google Rating') },
  { number: e('NEXT_PUBLIC_STAT2_NUMBER', '2,400+'), label: e('NEXT_PUBLIC_STAT2_LABEL', 'Happy Diners') },
  { number: e('NEXT_PUBLIC_STAT3_NUMBER', '6'), label: e('NEXT_PUBLIC_STAT3_LABEL', 'Years of Excellence') },
  { number: e('NEXT_PUBLIC_STAT4_NUMBER', '14th'), label: e('NEXT_PUBLIC_STAT4_LABEL', 'Floor, City Views') },
];

export const about = {
  image: e('NEXT_PUBLIC_ABOUT_IMAGE'),
  label: e('NEXT_PUBLIC_ABOUT_LABEL', 'Our Story'),
  heading: e('NEXT_PUBLIC_ABOUT_HEADING', 'Born From A Love Of The Sky'),
  para1: e('NEXT_PUBLIC_ABOUT_PARA1'),
  para2: e('NEXT_PUBLIC_ABOUT_PARA2'),
};

// Parse pipe-separated menu items: NAME|PRICE|DESC|IMAGE|CATEGORY|BADGE
function parseMenuItem(raw: string) {
  const parts = raw.split('|');
  return {
    name: parts[0] ?? '',
    price: parts[1] ?? '',
    desc: parts[2] ?? '',
    image: parts[3] ?? '',
    category: parts[4] ?? '',
    badge: parts[5] ?? '',
  };
}

export const menuItems = Array.from({ length: 20 }, (_, i) => {
  const raw = e(`NEXT_PUBLIC_MENU_ITEM${i + 1}`);
  return raw ? parseMenuItem(raw) : null;
}).filter(Boolean) as ReturnType<typeof parseMenuItem>[];

export const menuCategories = [
  e('NEXT_PUBLIC_MENU_CAT1', 'Small Plates'),
  e('NEXT_PUBLIC_MENU_CAT2', 'Mains'),
  e('NEXT_PUBLIC_MENU_CAT3', 'Desserts'),
  e('NEXT_PUBLIC_MENU_CAT4', 'Cocktails'),
  e('NEXT_PUBLIC_MENU_CAT5', 'Mocktails'),
  e('NEXT_PUBLIC_MENU_CAT6', 'Wine & Beer'),
].filter(Boolean);

// Parse pipe-separated gallery: URL|ALT
function parseGallery(raw: string) {
  const [url, alt] = raw.split('|');
  return { url: url ?? '', alt: alt ?? '' };
}

export const galleryImages = Array.from({ length: 12 }, (_, i) => {
  const raw = e(`NEXT_PUBLIC_GALLERY_IMAGE${i + 1}`);
  return raw ? parseGallery(raw) : null;
}).filter(Boolean) as ReturnType<typeof parseGallery>[];

export const events = Array.from({ length: 6 }, (_, i) => {
  const n = i + 1;
  const title = e(`NEXT_PUBLIC_EVENT${n}_TITLE`);
  if (!title) return null;
  return {
    title,
    desc: e(`NEXT_PUBLIC_EVENT${n}_DESC`),
    day: e(`NEXT_PUBLIC_EVENT${n}_DAY`),
    time: e(`NEXT_PUBLIC_EVENT${n}_TIME`),
    image: e(`NEXT_PUBLIC_EVENT${n}_IMAGE`),
  };
}).filter(Boolean) as { title: string; desc: string; day: string; time: string; image: string }[];

export const testimonials = Array.from({ length: 6 }, (_, i) => {
  const n = i + 1;
  const name = e(`NEXT_PUBLIC_TESTIMONIAL${n}_NAME`);
  if (!name) return null;
  return {
    name,
    role: e(`NEXT_PUBLIC_TESTIMONIAL${n}_ROLE`),
    text: e(`NEXT_PUBLIC_TESTIMONIAL${n}_TEXT`),
    stars: parseInt(e(`NEXT_PUBLIC_TESTIMONIAL${n}_STARS`, '5')),
  };
}).filter(Boolean) as { name: string; role: string; text: string; stars: number }[];

export const nav = {
  links: Array.from({ length: 8 }, (_, i) => {
    const n = i + 1;
    const label = e(`NEXT_PUBLIC_NAV_LINK${n}_LABEL`);
    if (!label) return null;
    return { label, href: e(`NEXT_PUBLIC_NAV_LINK${n}_HREF`, '/') };
  }).filter(Boolean) as { label: string; href: string }[],
  ctaText: e('NEXT_PUBLIC_NAV_CTA_TEXT', 'Reserve a Table'),
  ctaHref: e('NEXT_PUBLIC_NAV_CTA_HREF', '/reservations'),
};

export const social = {
  instagram: e('NEXT_PUBLIC_INSTAGRAM_URL'),
  instagramHandle: e('NEXT_PUBLIC_INSTAGRAM_HANDLE', '@theskygarden'),
  facebook: e('NEXT_PUBLIC_FACEBOOK_URL'),
  zomato: e('NEXT_PUBLIC_ZOMATO_URL'),
  swiggy: e('NEXT_PUBLIC_SWIGGY_URL'),
};

export const seo = {
  title: e('NEXT_PUBLIC_SEO_TITLE'),
  description: e('NEXT_PUBLIC_SEO_DESCRIPTION'),
  keywords: e('NEXT_PUBLIC_SEO_KEYWORDS'),
  pages: {
    home: { title: e('NEXT_PUBLIC_SEO_HOME_TITLE'), desc: e('NEXT_PUBLIC_SEO_HOME_DESC') },
    menu: { title: e('NEXT_PUBLIC_SEO_MENU_TITLE'), desc: e('NEXT_PUBLIC_SEO_MENU_DESC') },
    about: { title: e('NEXT_PUBLIC_SEO_ABOUT_TITLE'), desc: e('NEXT_PUBLIC_SEO_ABOUT_DESC') },
    gallery: { title: e('NEXT_PUBLIC_SEO_GALLERY_TITLE'), desc: e('NEXT_PUBLIC_SEO_GALLERY_DESC') },
    events: { title: e('NEXT_PUBLIC_SEO_EVENTS_TITLE'), desc: e('NEXT_PUBLIC_SEO_EVENTS_DESC') },
    contact: { title: e('NEXT_PUBLIC_SEO_CONTACT_TITLE'), desc: e('NEXT_PUBLIC_SEO_CONTACT_DESC') },
    reservations: { title: e('NEXT_PUBLIC_SEO_RESERVATIONS_TITLE'), desc: e('NEXT_PUBLIC_SEO_RESERVATIONS_DESC') },
  },
};

export const schema = {
  type: e('NEXT_PUBLIC_SCHEMA_TYPE', 'Restaurant'),
  priceRange: e('NEXT_PUBLIC_SCHEMA_PRICE_RANGE', '₹₹₹'),
  cuisine: e('NEXT_PUBLIC_SCHEMA_CUISINE', 'Continental, Mediterranean'),
  rating: e('NEXT_PUBLIC_SCHEMA_RATING', '4.9'),
  reviewCount: e('NEXT_PUBLIC_SCHEMA_REVIEW_COUNT', '2400'),
};

export const footer = {
  tagline: e('NEXT_PUBLIC_FOOTER_TAGLINE', 'Above the noise. Above the ordinary.'),
  copyright: e('NEXT_PUBLIC_FOOTER_COPYRIGHT', `© ${new Date().getFullYear()} ${site.name}. All rights reserved.`),
};

export const gaId = e('NEXT_PUBLIC_GA_ID');
export const llmsDescription = e('NEXT_PUBLIC_LLMS_DESCRIPTION');

export const whatsappLink = (message?: string) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message ?? contact.whatsappMessage)}`;
