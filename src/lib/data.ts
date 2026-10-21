export const contact = {
  address: "Jl. Penestanan Kelod, Sayan, Ubud, Gianyar, Bali 80571",
  whatsapp: "+62 813 532 52 817",
  whatsappLink: "https://wa.me/6281353252817",
  tel: "tel:+6281353252817",
  email: "info@thearkbali.com",
  instagram: "https://www.instagram.com/thearkbali/",
  facebook: "https://www.facebook.com/TheArkUbud/",
  youtube: "https://www.youtube.com/channel/UCiXf8fUPE6ExzJrGs0BO8iw/featured",
  tripadvisor:
    "https://www.tripadvisor.com/Hotel_Review-g297701-d12829494-Reviews-The_Ark_Retreat_Center-Ubud_Gianyar_Regency_Bali.html",
  google: "https://www.google.com/maps/search/?api=1&query=The+Ark+Ubud+Bali",
  map: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sThe+Ark+Ubud+Bali!6i15",
};

export const nav = [
  { href: "/", short: "Home" },
  { href: "/the-reason-retreats", short: "The Reason" },
  { href: "/host-your-retreat", short: "Host" },
  { href: "/calendar", short: "Calendar" },
  { href: "/team", short: "Team" },
  { href: "/gallery", short: "Gallery" },
  { href: "/reviews", short: "Reviews" },
];

export const img = (name: string) => `/img/${name}.webp`;

export type Room = {
  name: string;
  tone: string;
  type: "Deluxe Room" | "Deluxe Suite";
  feature: string;
  images: string[];
};

export const rooms: Room[] = [
  { name: "Amethyst", tone: "#8f6bb0", type: "Deluxe Room", feature: "Balcony over the jungle", images: ["the-reason-retreats-25", "gallery-32"] },
  { name: "Carnelian", tone: "#c4643a", type: "Deluxe Room", feature: "Twin or king bedding", images: ["the-reason-retreats-26", "gallery-33", "the-reason-retreats-27"] },
  { name: "Celestite", tone: "#8fb5cf", type: "Deluxe Room", feature: "Bright garden outlook", images: ["the-reason-retreats-28", "gallery-35", "gallery-37"] },
  { name: "Citrine", tone: "#d9a73a", type: "Deluxe Suite", feature: "Private terrace & kitchenette", images: ["the-reason-retreats-30", "the-reason-retreats-29", "gallery-42", "gallery-40"] },
  { name: "Jade", tone: "#3f8f6a", type: "Deluxe Room", feature: "Open-air garden bathroom", images: ["the-reason-retreats-31", "the-reason-retreats-32", "gallery-43"] },
  { name: "Onyx", tone: "#2b2b2b", type: "Deluxe Room", feature: "Calm monochrome retreat", images: ["the-reason-retreats-33", "gallery-47", "gallery-48"] },
  { name: "Rose Quartz", tone: "#e3a3ad", type: "Deluxe Room", feature: "Terrace by the pool", images: ["the-reason-retreats-34", "gallery-49"] },
  { name: "Sodalite", tone: "#3b5c9a", type: "Deluxe Room", feature: "Balcony in the treetops", images: ["the-reason-retreats-35", "the-reason-retreats-36", "gallery-53", "gallery-54"] },
];

/** "Rose Quartz" → "rose-quartz", used in /gallery?room=… links */
export const roomSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export const team = [
  { name: "Mangsu", role: "Chef", img: "team-06", line: "Our “Balinese mom” for 10+ years — her meals taste like home." },
  { name: "Thea", role: "Operations Manager", img: "team-09", line: "Quick to help, quicker to smile. Loves a night by the bonfire." },
  { name: "Westri", role: "Assistant Retreat Manager", img: "team-10", line: "Welcomes every guest like an old friend." },
  { name: "Krisna", role: "Front Desk", img: "team-05", line: "Makes every arrival feel special." },
  { name: "Ayu", role: "Kitchen", img: "team-01", line: "Six years of warmth, flavour and fun." },
  { name: "Eka", role: "Kitchen & Fruit Carving", img: "team-02", line: "Turns every fruit platter into art." },
  { name: "Made", role: "Kitchen", img: "team-07", line: "Brings retreat-centre experience and endless energy." },
  { name: "Gokong", role: "Housekeeping", img: "team-03", line: "Five years keeping The Ark spotless and running." },
  { name: "Sumi", role: "Housekeeping", img: "team-08", line: "Detail-obsessed — every corner, immaculate." },
  { name: "Jodi", role: "Housekeeping", img: "team-04", line: "A warm smile and fresh rooms, every day." },
  { name: "Yogi", role: "Intern", img: "team-11", line: "Calm, careful and always ready to help." },
];

export type Review = { quote: string; name: string; when?: string };

export const reviews: Review[] = [
  { quote: "Tucked away like we were the only ones in Bali — so peaceful. The staff went above and beyond.", name: "Sonja", when: "May 2024" },
  { quote: "A hidden gem in the centre of Ubud. The busyness disappears and you land softly in an oasis of tranquility.", name: "Asina", when: "April 2024" },
  { quote: "A safe, homely heaven amongst the rice fields and palm trees. The food is healing, delicious medicine.", name: "Catarina", when: "February 2024" },
  { quote: "I've travelled the world for 26 years — this is one of the best experiences I've had in every way.", name: "Debra", when: "September 2024" },
  { quote: "They handled our crew of 18 beautifully. Everything was done professionally. We'll be back for sure.", name: "Vitalie", when: "April 2023" },
  { quote: "Arguably the best place I have ever stayed in my entire life.", name: "Leah P", when: "January 2026" },
];

export const reasonReviews: Review[] = [
  { quote: "Exactly what I needed. Waterfall blessings, zip-lining over rice fields and the best fire ceremony ever.", name: "Barbara Nunez", when: "August 2025" },
  { quote: "This is the one to book. You will not regret it — and you'll want to bring your friends back.", name: "Davina Cole", when: "August 2025" },
  { quote: "27 countries, high tea at the Burj Al Arab… but put The Reason Retreat on your bucket list.", name: "Joy-joy Craufurd", when: "August 2025" },
  { quote: "Simply magical. More than a hotel, it truly feels like a home — with the kindest team ever.", name: "Keren Zefania", when: "September 2026" },
];

export const hostReviews: Review[] = [
  { quote: "Very happy I hosted a group here. The owner is intuitive and accommodates all that's needed. Thank you for making my work easy.", name: "Marija Pocekutova" },
  { quote: "A stunning sanctuary in the heart of Ubud. You feel supported and held each moment.", name: "Lara" },
  { quote: "We had a retreat at the Ark — absolutely beautiful. Food so good and accommodating to dietary needs.", name: "Kelly Costa" },
  { quote: "Set back from the road, the door opens to a peaceful outdoor living space. Staff couldn't do enough.", name: "Geri Esposito" },
];

export type CalEvent = { title: string; start: string; end?: string; reason?: boolean };

export const events: CalEvent[] = [
  { title: "Private Retreat", start: "2026-10-24", end: "2026-10-31" },
  { title: "Private Retreat", start: "2026-10-31", end: "2026-11-03" },
  { title: "Private Retreat", start: "2026-11-07", end: "2026-11-15" },
  { title: "Private Retreat", start: "2026-11-28", end: "2026-12-05" },
  { title: "The Reason Retreat", start: "2026-12-06", end: "2026-12-12", reason: true },
  { title: "The Reason Retreat", start: "2027-02-14", end: "2027-02-20", reason: true },
  { title: "Private Retreat", start: "2027-03-02", end: "2027-03-09" },
  { title: "Private Retreat", start: "2027-03-10", end: "2027-03-15" },
  { title: "Private Retreat", start: "2027-03-28", end: "2027-04-03" },
  { title: "Private Retreat", start: "2027-04-04", end: "2027-04-11" },
  { title: "Private Retreat", start: "2027-04-12", end: "2027-04-17" },
  { title: "Private Retreat", start: "2027-04-18", end: "2027-04-25" },
  { title: "The Reason Retreat", start: "2027-04-25", end: "2027-05-01", reason: true },
  { title: "Private Retreat", start: "2027-05-02", end: "2027-05-07" },
  { title: "Private Retreat", start: "2027-05-08", end: "2027-05-13" },
  { title: "Private Retreat", start: "2027-05-17", end: "2027-05-21" },
  { title: "Private Retreat", start: "2027-05-22", end: "2027-05-29" },
  { title: "The Reason Retreat", start: "2027-05-30", end: "2027-06-05", reason: true },
  { title: "Private Retreat", start: "2027-06-16", end: "2027-06-23" },
  { title: "Private Retreat", start: "2027-06-26", end: "2027-07-03" },
  { title: "Private Retreat", start: "2027-07-18", end: "2027-07-23" },
  { title: "The Reason Retreat", start: "2027-07-24", end: "2027-07-30", reason: true },
  { title: "The Reason Retreat", start: "2027-09-05", end: "2027-09-11", reason: true },
  { title: "Private Retreat", start: "2027-09-16" },
  { title: "The Reason Retreat", start: "2027-11-07", end: "2027-11-13", reason: true },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** No-break space: a date range never splits across two lines */
export const NB = " ";
const parts = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: MONTHS[m - 1], d };
};

/** "6 – 12 Dec", "25 Apr – 1 May" or "16 Sep" — the one date style used across the site */
export const dateRange = (start: string, end?: string) => {
  const a = parts(start);
  if (!end) return `${a.d}${NB}${a.m}`;
  const b = parts(end);
  const from = a.m === b.m && a.y === b.y ? `${a.d}` : `${a.d}${NB}${a.m}`;
  return `${from}${NB}–${NB}${b.d}${NB}${b.m}`;
};

/** Events not yet over — finished ones drop off each time the page regenerates */
export const upcoming = (list: CalEvent[]) => {
  const today = new Date().toISOString().slice(0, 10);
  return list.filter((e) => (e.end ?? e.start) >= today);
};

/** Reason Retreat dates, read from the calendar so the two pages always agree */
export const reasonDates = () =>
  upcoming(events.filter((e) => e.reason)).map((e, k) => ({
    range: dateRange(e.start, e.end),
    year: e.start.slice(0, 4),
    next: k === 0,
  }));
