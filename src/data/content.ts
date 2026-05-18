/*
 * ============================================================
 *  MANGOS — SINGLE CONTENT SOURCE
 * ============================================================
 *  Every piece of copy, every link, every image reference and
 *  menu record the site renders comes from THIS file. Components
 *  contain zero hardcoded content — they only read from here.
 *
 *  Backend swap plan: when the API project is ready, replace the
 *  literal values below with `fetch()` calls (or a generated API
 *  client) that return the same shapes. Nothing in the component
 *  layer needs to change — only this module.
 *
 *  Copy convention (so content stays plain, JSON-serializable):
 *    "\n"      → line break        (rendered as <br/>)
 *    "*text*"  → emphasis accent   (rendered as <em>, script font)
 *  Use the <Rich/> component to render any string with these.
 * ============================================================
 */

import logo from "../public/logo.png";
import type {
  CocktailItem,
  GalleryTile,
  GrillPhoto,
  GrillSignatureItem,
  GrillStoryFrame,
  HookahFlavor,
  MenuCategory,
  MenuVariant,
  Review,
} from "../types";

/* ---------- Global brand / contact / assets ---------- */

export const SITE = {
  name: "Mangos",
  phone: "+16144293694",
  phoneLabel: "(614) 429‑3694",
  email: "mangoscafecbus@gmail.com",
  address: "21 Smith Pl, Columbus OH",
  loyaltyUrl: "http://mangosbh.mkiosk.info/?1527",
  mapsUrl: "https://maps.google.com/?q=21+Smith+Pl+Columbus+OH",
  copyright: "© 2026 Mangos Cafe · Columbus, OH",
  assets: { logo },
  socials: [
    { label: "IG", name: "Instagram", href: "https://www.instagram.com/mangos.614" },
    { label: "FB", name: "Facebook", href: "https://www.facebook.com/MangosOhio" },
    { label: "TT", name: "TikTok", href: "https://www.tiktok.com/@mangos614" },
  ],
  delivery: [
    { name: "DoorDash", href: "https://www.doordash.com/store/mangos-cafe-columbus-717533/en-US" },
    { name: "Uber Eats", href: "https://www.ubereats.com/columbus/food-delivery/mangos-cafe/CcAGJ9v7TrC2UjaMYdVgZA" },
    { name: "Grubhub", href: "https://www.grubhub.com/restaurant/mangos-cafe-21-smith-pl-columbus/1410734" },
    { name: "Postmates", href: "https://postmates.com/merchant/mangos-cafe-columbus" },
  ],
} as const;

export const TEL = `tel:${SITE.phone}`;

/* ---------- Landing / split door ---------- */

export const LANDING = {
  caption: "One family · two rooms · pick yours",
  sides: {
    bar: {
      to: "/bar",
      ariaLabel: "Enter Mangos Sports Bar, Hookah & Kitchen",
      photoSeed: "mangos-bar-door-night",
      index: "01 — Bar",
      badge: "Sports Bar · Hookah · Kitchen",
      title: "SPORTS BAR\nHOOKAH\nKITCHEN",
      sub: "LED hookah, a full bar, and a patio that runs through Ohio winters.",
      enter: "Enter the bar →",
      foot: ["21 Smith Pl · Short North", "Open till 1 AM"],
    },
    grill: {
      to: "/grill",
      ariaLabel: "Enter Mangos Mediterranean Grill",
      photoSeed: "mangos-grill-door-mezze",
      index: "02 — Grill",
      badge: "Mediterranean Grill · Halal",
      title: "Mediterranean\n*Grill*",
      sub: "Halal mezze, charcoal over olive wood, and slow Sunday lunches.",
      enter: "Enter the grill →",
      foot: ["One block away · Halal", "Lunch & dinner"],
    },
  },
} as const;

/* ---------- Page navigation ---------- */

type NavConfig = {
  links: { href: string; label: string }[];
  cross: { to: string; label: string };
};

export const NAV: Record<MenuVariant, NavConfig> = {
  bar: {
    links: [
      { href: "#hookah", label: "Hookah" },
      { href: "#menu", label: "Menu" },
      { href: "#events", label: "Events" },
    ],
    cross: { to: "/grill", label: "The Grill" },
  },
  grill: {
    links: [
      { href: "#grill-menu", label: "Menu" },
      { href: "#signature", label: "Signature" },
      { href: "#events", label: "Catering" },
      { href: "#visit", label: "Visit" },
    ],
    cross: { to: "/bar", label: "The Bar" },
  },
};

export const NAV_CTA = { label: "Reserve →", href: TEL };

/* ---------- Bar hero ---------- */

export const BAR_HERO = {
  eyebrow: "21 Smith Pl · Short North",
  title: "AFTER DARK\nON SMITH PLACE",
  sub: "LED hookah, a full bar, and a patio that never closes — even in an Ohio January.",
  ctas: [
    { label: "Reserve a table", href: TEL, style: "primary" as const },
    { label: "See the menu →", href: "#menu", style: "ghost" as const },
  ],
  meta: ["Open till 1 AM Fri", "21+ · Cigar lounge", "Heated patio · 365"],
};

/* ---------- Bar — hookah + cocktails ---------- */

export const HOOKAH_HEADER = {
  eyebrow: "Exceptional Hookah",
  title: "House blends.\n*Custom LED.*",
};

export const HOOKAH_FLAVORS: HookahFlavor[] = [
  { num: "01", name: "Mango Tango", flavors: "Ripe mango · passion fruit · mint", price: "$25", glow: "#ff8a3d" },
  { num: "02", name: "Midnight Rose", flavors: "Rose petal · pomegranate · cardamom", price: "$28", glow: "#c97064" },
  { num: "03", name: "Tipsy LED", flavors: "House blend · custom LED base", price: "$32", glow: "#48c6ff" },
  { num: "04", name: "Short North", flavors: "Blueberry · lemon · spearmint", price: "$26", glow: "#9b6aff" },
  { num: "05", name: "Cuban Mojito", flavors: "Lime · mint · brown sugar · rum tobacco", price: "$28", glow: "#6bff9e" },
  { num: "06", name: "Sahara Gold", flavors: "Honey · saffron · vanilla bean", price: "$30", glow: "#f5c451" },
  { num: "07", name: "Tehran Nights", flavors: "Cardamom · rose · pistachio", price: "$28", glow: "#ff599e" },
  { num: "08", name: "Mangos House", flavors: "Our signature blend, ask the bartender", price: "$32", glow: "#ff6a1a" },
];

export const COCKTAILS_HEADER = {
  eyebrow: "Behind The Bar",
  title: "Pour with *purpose.*",
};

export const COCKTAILS: CocktailItem[] = [
  { kind: "martini", name: "Mango Martini", color: "#ff8a3d", ingr: "Vodka · mango · lime", px: "14" },
  { kind: "rocks", name: "Smoked Old Fashioned", color: "#a0522d", ingr: "Bourbon · smoked sugar · bitters", px: "16" },
  { kind: "highball", name: "Short North Spritz", color: "#f5c451", ingr: "Aperol · prosecco · soda", px: "13" },
  { kind: "coupe", name: "Saffron Sour", color: "#e94e1b", ingr: "Whiskey · saffron · honey · lemon", px: "15" },
];

/* ---------- Grill hero + intro + story + signature ---------- */

export const GRILL_HERO = {
  seed: "mangos-grill-hero",
  eyebrow: "Mangos Mediterranean Grill · Halal",
  title: "The kind of food\nthat *brings people*\ntogether.",
  sub: "Halal mezze, charcoal over olive wood, and the slow Sunday lunch your grandmother would approve of — Short North, Columbus.",
  ctas: [
    { label: "View the menu", href: "#grill-menu", style: "primary" as const },
    { label: "Order pickup →", href: "#order", style: "ghost" as const },
  ],
  meta: ["Halal certified", "Charcoal — never gas", "Open Tue–Sun"],
};

export const GRILL_INTRO = {
  eyebrow: "Mangos Mediterranean Grill",
  title: "Where the *family* eats.",
  p: "A halal kitchen built around charcoal, citrus, and slow Sunday lunches. The mezze comes out first. The grill takes its time. Bring the family — bring everyone's family.",
  meta: [
    { k: "Halal", v: "Hand-selected, certified, daily delivery" },
    { k: "Cuisine", v: "Lebanese · Jordanian · Levantine" },
    { k: "Hours", v: "Tue–Sun · 11am–10pm" },
    { k: "Steps from", v: "Mangos Sports Bar — same family, one block" },
  ],
};

export const GRILL_STORY: GrillStoryFrame[] = [
  {
    eyebrow: "The Sourcing",
    h: "Halal · whole-animal · daily",
    p: "Every cut is hand-selected from halal-certified purveyors in central Ohio. Whole animals. Daily delivery. Nothing pre-portioned, nothing frozen.",
  },
  {
    eyebrow: "The Spice",
    h: "Toasted, ground, in-house",
    p: "Sumac from Aleppo. Cardamom pods from Guatemala. Saffron from Iran. We toast and grind every spice on the day we use it. Your nose will know.",
  },
  {
    eyebrow: "The Fire",
    h: "Charcoal — never gas",
    p: "Olive-wood charcoal in a built-in mangal. The crust on the kafta, the smoke on the lamb chops, the snap on the chicken — that's twelve hundred degrees of patience.",
  },
];

export const GRILL_SIGNATURE_HEADER = {
  eyebrow: "Off the mangal",
  title: "The dishes people\n*drive across town for.*",
  note: "Charcoal-grilled to order. Spices toasted the morning we use them. Bread still warm when it reaches the table.",
};

export const GRILL_SIGNATURE: GrillSignatureItem[] = [
  { name: "Lamb Shawarma", desc: "Marinated 24 hours · garlic toum · pickles", price: "18", seed: "mangos-shawarma" },
  { name: "Mixed Grill", desc: "Lamb · chicken · kafta · rice · salad — for two", price: "34", seed: "mangos-mixed-grill" },
  { name: "Lamb Chops", desc: "Three chops · rosemary · charred lemon", price: "26", seed: "mangos-lamb-chops" },
  { name: "Mansaf", desc: "Lamb · jameed yogurt · almonds · saffron rice", price: "24", seed: "mangos-mansaf" },
  { name: "Hummus Beiruti", desc: "House-made · lemon · garlic · warm pita", price: "9", seed: "mangos-hummus" },
  { name: "Knafeh", desc: "Warm cheese · semolina · syrup · pistachio", price: "10", seed: "mangos-knafeh" },
];

/* ---------- Gallery ---------- */

export const GALLERY = {
  bar: { title: "Around the *room*", handle: "@mangos.614" },
  grill: { title: "From the *kitchen*", handle: "@mangos.614" },
};

export const GALLERY_TILES: GalleryTile[] = [
  { kind: "nightlife", label: "LED Hookahs", tag: "Bar" },
  { kind: "patio", label: "The Heated Patio", tag: "Bar" },
  { kind: "bottles", label: "The Top Shelf", tag: "Bar" },
  { kind: "food", label: "Wing Night", tag: "Bar" },
  { kind: "cocktail", label: "Mango Martini", tag: "Bar" },
  { kind: "interior", label: "After Hours", tag: "Bar" },
  { kind: "nightlife", label: "Sahara Gold", tag: "Bar" },
  { kind: "food", label: "Loaded Tots", tag: "Bar" },
];

export const GRILL_PHOTOS: GrillPhoto[] = [
  { seed: "mangos-mezze-spread", label: "Mezze for the table" },
  { seed: "mangos-mangal-fire", label: "On the mangal" },
  { seed: "mangos-pita-fresh", label: "Bread, baked daily" },
  { seed: "mangos-shawarma-cut", label: "Shaved to order" },
  { seed: "mangos-family-table", label: "The long table" },
  { seed: "mangos-sweets-tray", label: "House-made sweets" },
];

/* ---------- Reviews ---------- */

export const REVIEWS: Review[] = [
  {
    quote:
      "One of the best hookah spots in Columbus. The house tea? They offered a glass on the house — it was so good I had to buy a whole pot.",
    who: "Teretha L.",
    meta: "Yelp · ★★★★★",
    initial: "T",
    room: "bar",
  },
  {
    quote:
      "The patio is unmatched. Heaters in winter, fans in summer, and the LED hookahs are a whole vibe of their own.",
    who: "Marcus B.",
    meta: "Google · ★★★★★",
    initial: "M",
    room: "bar",
  },
  {
    quote:
      "Mediterranean Grill across the way is now my weekend ritual. The lamb shawarma. The toum. I can't go back.",
    who: "Layla A.",
    meta: "Instagram · ★★★★★",
    initial: "L",
    room: "grill",
  },
  {
    quote:
      "Two locations, one family. The bar for the boys, the grill for Sunday lunch with mom. Both feel like home.",
    who: "Demetri K.",
    meta: "Google · ★★★★★",
    initial: "D",
    room: "both",
  },
  {
    quote:
      "The mixed grill for two is a feast. Charcoal you can taste, bread still warm, and the maqluba on Sunday is worth the drive.",
    who: "Sami H.",
    meta: "Google · ★★★★★",
    initial: "S",
    room: "grill",
  },
  {
    quote:
      "Booked the back room for my brother's 30th. Private bartender, the game on the projector, hookah all night. They ran the whole thing.",
    who: "Andre W.",
    meta: "Yelp · ★★★★★",
    initial: "A",
    room: "bar",
  },
];

/* ---------- Events ---------- */

type EventsConfig = {
  eyebrow: string;
  title: string;
  pitch: string;
  cta: string;
  features: { h: string; p: string }[];
};

export const EVENTS: Record<MenuVariant, EventsConfig> = {
  bar: {
    eyebrow: "Private Events",
    title: "Birthday *nights.*\nWatch *parties.*\nBottle *service.*",
    pitch:
      "Reserve the back room — private LED hookah, a dedicated bartender, the game on the projector. We close down for parties up to 30.",
    cta: "Book your night →",
    features: [
      { h: "The Back Room", p: "Private LED hookah service, dedicated bartender, projector for the game, capacity 30." },
      { h: "Patio Buyout", p: "The whole heated patio — your music, your guest list, year-round." },
      { h: "Watch Party Package", p: "Reserved seating, wing platters, bucket service, every screen on your game." },
    ],
  },
  grill: {
    eyebrow: "Private Dining",
    title: "Family *dinners.*\nEngagement *nights.*\nSunday *gatherings.*",
    pitch:
      "Reserve the family hall — long-table dining, a custom mezze spread, kafta carved at the table. Seats up to 40.",
    cta: "Book your night →",
    features: [
      { h: "The Family Hall", p: "Long-table dining, custom mezze spread, kafta service, capacity 40." },
      { h: "Custom Mezze Spread", p: "Built around your guests — vegetarian, halal, family-style, endless bread." },
      { h: "Off-Site Catering", p: "The mangal travels. Weddings, office lunches, holidays — we bring the fire." },
    ],
  },
};

/* ---------- Order ---------- */

export const ORDER = {
  eyebrow: "Delivery or pickup",
  title: "Order *in*",
  p: "The full grill, packed hot and sent out — every hour the kitchen is open.",
  hours: [
    { day: "Tue–Thu", time: "11 AM – 10 PM" },
    { day: "Fri", time: "11 AM – 11 PM" },
    { day: "Sat", time: "12 PM – 11 PM" },
    { day: "Sun", time: "12 PM – 9 PM" },
  ],
  callLabel: `Call to order · ${SITE.phoneLabel}`,
};

/* ---------- Visit ---------- */

type VisitConfig = {
  eyebrow: string;
  name: [string, string];
  addr: [string, string];
  callLabel: string;
  secondary: { href: string; label: string };
  mark: string;
  hours: { days: string; time: string; idx: number[] }[];
};

export const VISIT: Record<MenuVariant, VisitConfig> = {
  bar: {
    eyebrow: "Sports Bar · Hookah · Kitchen",
    name: ["21 Smith", "Place"],
    addr: ["Short North Arts District", "Columbus, OH 43201"],
    callLabel: SITE.phoneLabel,
    secondary: { href: SITE.mapsUrl, label: "Get directions" },
    mark: "Short North",
    hours: [
      { days: "Sun", time: "12 PM – 12:30 AM", idx: [0] },
      { days: "Mon – Thu", time: "4 PM – 12:30 AM", idx: [1, 2, 3, 4] },
      { days: "Fri", time: "4 PM – 1 AM", idx: [5] },
      { days: "Sat", time: "12 PM – 1 AM", idx: [6] },
    ],
  },
  grill: {
    eyebrow: "Mediterranean Grill · Halal",
    name: ["Mangos", "Mediterranean Grill"],
    addr: ["One block from the bar", "Short North · Columbus, OH"],
    callLabel: "Call the grill",
    secondary: { href: "https://www.facebook.com/MangosMediterraneanGrill/", label: "Facebook" },
    mark: "Columbus",
    hours: [
      { days: "Mon", time: "Closed", idx: [1] },
      { days: "Tue – Thu", time: "11 AM – 10 PM", idx: [2, 3, 4] },
      { days: "Fri", time: "11 AM – 11 PM", idx: [5] },
      { days: "Sat", time: "12 PM – 11 PM", idx: [6] },
      { days: "Sun", time: "12 PM – 9 PM", idx: [0] },
    ],
  },
};

/* ---------- Bridge (cross-link between rooms) ---------- */

type BridgeConfig = {
  small: string;
  title: string;
  sub: string;
  to: string;
  cta: string;
  back: string;
};

export const BRIDGE: Record<MenuVariant, BridgeConfig> = {
  grill: {
    small: "Same family · one block away",
    title: "Still hungry?\n*The Grill.*",
    sub: "Halal mezze, charcoal-grilled meats, slow Sunday lunches — steps from the bar.",
    to: "/grill",
    cta: "Enter the grill →",
    back: "← Back to the door",
  },
  bar: {
    small: "Same family · one block away",
    title: "After dinner,\n*the Bar.*",
    sub: "LED hookah, a full bar, and a patio that runs through Ohio winters.",
    to: "/bar",
    cta: "Enter the bar →",
    back: "← Back to the door",
  },
};

/* ---------- Footer ---------- */

export const FOOTER = {
  signoff: "Come *mango* with us.",
  blurb: {
    bar: "The bar that turns the patio on year-round. LED hookah, a full bar, and the room where the night begins — and ends.",
    grill:
      "The grill that sets the long table. Halal mezze, charcoal over olive wood, and the slow Sunday lunch your grandmother would approve of.",
  },
  exploreTitle: "Explore",
  orderTitle: "Order",
  contactTitle: "Contact",
  entrance: "The entrance",
  changeRoom: "Change room ↗",
  links: {
    bar: [
      { label: "Hookah", href: "#hookah" },
      { label: "Menu", href: "#menu" },
      { label: "Private Events", href: "#events" },
      { label: "Hours & Map", href: "#visit" },
    ],
    grill: [
      { label: "The Menu", href: "#grill-menu" },
      { label: "The Craft", href: "#story" },
      { label: "Order In", href: "#order" },
      { label: "Hours & Map", href: "#visit" },
    ],
  } as Record<MenuVariant, { label: string; href: string }[]>,
  cross: {
    bar: { to: "/grill", label: "The Grill" },
    grill: { to: "/bar", label: "The Bar" },
  } as Record<MenuVariant, { to: string; label: string }>,
};

/* ---------- Menu item detail page ---------- */

export const MENU_ITEM = {
  reserve: "Reserve a table",
  callToOrder: "Call to order",
  back: "← Back to the menu",
  missing: {
    eyebrow: "Off the menu",
    title: "We couldn't find that dish.",
    bio: "It may have been renamed or rotated out. The full menu is still right here.",
    cta: "Back to the menu",
  },
};

/* ---------- Menus (single source for both pages) ---------- */

export const MENU_INTRO: Record<MenuVariant, { eyebrow: string; title: string; note: string }> = {
  bar: {
    eyebrow: "Kitchen till midnight",
    title: "The Menu",
    note: "Wings, smash burgers, loaded everything. Tap a dish for the full story.",
  },
  grill: {
    eyebrow: "Halal · charcoal",
    title: "The Menu",
    note: "Halal certified. Spices toasted in-house. Bread baked daily. Tap any dish to see it.",
  },
};

export const MENUS: Record<MenuVariant, MenuCategory[]> = {
  bar: [
    {
      id: "starters",
      title: "Starters",
      note: "Made to share",
      items: [
        {
          id: "mangos-wings",
          name: "Mangos Wings",
          desc: "Buffalo · BBQ · garlic parm · mango habanero",
          bio: "A pound of jumbo wings tossed to order in your sauce — the mango habanero is the one regulars come back for.",
          price: "14",
          image: "mangos-wings",
        },
        {
          id: "truffle-fries",
          name: "Truffle Fries",
          desc: "Hand-cut, parmesan, garlic aioli",
          bio: "Hand-cut potatoes fried twice, finished with truffle oil and shaved parmesan, with a garlic aioli for dipping.",
          price: "11",
          image: "mangos-truffle-fries",
        },
        {
          id: "mozzarella-sticks",
          name: "Mozzarella Sticks",
          desc: "Marinara, basil, parmesan crust",
          bio: "Hand-breaded in a parmesan crust, fried golden, and pulled long over a basil marinara.",
          price: "10",
          image: "mangos-mozzarella-sticks",
        },
        {
          id: "onion-rings",
          name: "Onion Rings",
          desc: "Beer-battered, smoked aioli",
          bio: "Thick-cut sweet onions in a crisp beer batter with a smoked-paprika aioli.",
          price: "9",
          image: "mangos-onion-rings",
        },
        {
          id: "fried-pickles",
          name: "Fried Pickles",
          desc: "Buttermilk-battered, ranch",
          bio: "Dill spears in a buttermilk batter, fried until they snap, served with house ranch.",
          price: "9",
          image: "mangos-fried-pickles",
        },
        {
          id: "loaded-tots",
          name: "Loaded Tots",
          desc: "Cheddar, bacon, scallion, sour cream",
          bio: "Crispy tots buried under sharp cheddar, smoked bacon, scallion, and a cool sour cream.",
          price: "12",
          image: "mangos-loaded-tots",
        },
      ],
    },
    {
      id: "mains",
      title: "Mains",
      note: "Hand-held & loaded",
      items: [
        {
          id: "smash-burger",
          name: "Smash Burger",
          desc: "Double patty, american, special sauce, brioche",
          bio: "Two smashed beef patties, melted American, pickles, and our special sauce on a toasted brioche bun.",
          price: "17",
          image: "mangos-smash-burger",
        },
        {
          id: "crispy-chicken",
          name: "Crispy Chicken",
          desc: "Buttermilk-fried, slaw, pickles, hot honey",
          bio: "A buttermilk-brined thigh fried crisp, with slaw, pickles, and a drizzle of hot honey.",
          price: "16",
          image: "mangos-crispy-chicken",
        },
        {
          id: "mangos-tenders",
          name: "Mangos Tenders",
          desc: "Five-piece, choice of sauce, fries",
          bio: "Five hand-battered tenders with fries and your pick of house sauces.",
          price: "15",
          image: "mangos-tenders",
        },
        {
          id: "man-vs-fries",
          name: "Man vs Fries",
          desc: "Loaded chili-cheese tower, jalapeños, sour cream",
          bio: "A tower of fries under house chili, cheese, jalapeños, and sour cream. Bring a friend.",
          price: "19",
          image: "mangos-man-vs-fries",
        },
        {
          id: "chicken-caesar-wrap",
          name: "Chicken Caesar Wrap",
          desc: "Crispy romaine, parmesan, garlic dressing",
          bio: "Grilled chicken, crisp romaine, parmesan, and a garlic Caesar rolled in a warm flour wrap.",
          price: "14",
          image: "mangos-caesar-wrap",
        },
        {
          id: "beyond-burger",
          name: "Beyond Burger",
          desc: "Plant-based, smoked gouda, caramelized onion",
          bio: "A plant-based Beyond patty with smoked gouda and slow caramelized onion — no compromise.",
          price: "17",
          image: "mangos-beyond-burger",
        },
      ],
    },
  ],
  grill: [
    {
      id: "mezze",
      title: "Mezze",
      note: "Cold & warm",
      items: [
        {
          id: "hummus-beiruti",
          name: "Hummus Beiruti",
          desc: "House-made, lemon, garlic, warm pita",
          bio: "Chickpeas blended smooth with tahini, lemon, and garlic, finished with olive oil and warm pita.",
          price: "9",
          image: "mangos-hummus",
        },
        {
          id: "baba-ganoush",
          name: "Baba Ganoush",
          desc: "Smoked eggplant, tahini, pomegranate",
          bio: "Eggplant charred over the coals, whipped with tahini and lemon, topped with pomegranate.",
          price: "10",
          image: "mangos-baba-ganoush",
        },
        {
          id: "tabbouleh",
          name: "Tabbouleh",
          desc: "Parsley, bulgur, mint, tomato, lemon",
          bio: "A bright parsley salad with bulgur, mint, and tomato in a lemon-olive oil dressing.",
          price: "9",
          image: "mangos-tabbouleh",
        },
        {
          id: "fattoush",
          name: "Fattoush",
          desc: "Crisp greens, sumac, toasted pita",
          bio: "Crisp greens and vegetables with sumac and shards of toasted pita in a tangy dressing.",
          price: "10",
          image: "mangos-fattoush",
        },
        {
          id: "falafel",
          name: "Falafel",
          desc: "Chickpea, herbs, tahini sauce — six pieces",
          bio: "Six herb-flecked chickpea fritters fried to order, served with tahini sauce.",
          price: "8",
          image: "mangos-falafel",
        },
        {
          id: "stuffed-grape-leaves",
          name: "Stuffed Grape Leaves",
          desc: "Rice, herbs, lemon — six pieces",
          bio: "Grape leaves hand-rolled around herbed rice and slow-cooked in lemon and olive oil.",
          price: "11",
          image: "mangos-grape-leaves",
        },
      ],
    },
    {
      id: "mangal",
      title: "From the Mangal",
      note: "Charcoal-grilled",
      items: [
        {
          id: "lamb-shawarma",
          name: "Lamb Shawarma",
          desc: "Marinated 24h, garlic toum, pickles, fries",
          bio: "Lamb marinated a full day, stacked and shaved off the spit, with garlic toum, pickles, and fries.",
          price: "18",
          image: "mangos-shawarma",
        },
        {
          id: "chicken-shawarma",
          name: "Chicken Shawarma",
          desc: "Char-grilled, toum, sumac onion, pita",
          bio: "Char-grilled marinated chicken with whipped toum, sumac onion, and warm pita.",
          price: "15",
          image: "mangos-chicken-shawarma",
        },
        {
          id: "beef-kafta",
          name: "Beef Kafta",
          desc: "Hand-rolled, charcoal-grilled, tahini, parsley",
          bio: "Hand-rolled spiced beef skewers grilled over olive-wood charcoal, with tahini and parsley.",
          price: "17",
          image: "mangos-kafta",
        },
        {
          id: "mixed-grill",
          name: "Mixed Grill",
          desc: "Lamb · chicken · kafta, rice, salad — for two",
          bio: "A platter of lamb, chicken, and kafta with rice and salad — built to share between two.",
          price: "34",
          image: "mangos-mixed-grill",
        },
        {
          id: "shish-tawook",
          name: "Shish Tawook",
          desc: "Yogurt-marinated chicken, basmati, garlic sauce",
          bio: "Yogurt-and-garlic marinated chicken skewers over basmati with garlic sauce.",
          price: "16",
          image: "mangos-shish-tawook",
        },
        {
          id: "lamb-chops",
          name: "Lamb Chops",
          desc: "Three chops, rosemary, charred lemon",
          bio: "Three frenched lamb chops grilled hot and fast with rosemary and charred lemon.",
          price: "26",
          image: "mangos-lamb-chops",
        },
      ],
    },
    {
      id: "plates",
      title: "Family Plates",
      note: "Slow & shared",
      items: [
        {
          id: "maqluba",
          name: "Maqluba",
          desc: "Upside-down rice, lamb, eggplant — Sunday only",
          bio: "The Sunday classic — a pot of spiced rice, lamb, and eggplant flipped at the table.",
          price: "22",
          image: "mangos-maqluba",
        },
        {
          id: "mansaf",
          name: "Mansaf",
          desc: "Lamb, jameed yogurt, almonds, saffron rice",
          bio: "Jordan's national dish: lamb in tangy jameed yogurt over saffron rice with toasted almonds.",
          price: "24",
          image: "mangos-mansaf",
        },
        {
          id: "vegetarian-mezze",
          name: "Vegetarian Mezze",
          desc: "Hummus, baba, tabbouleh, falafel, pita",
          bio: "A full spread of hummus, baba ganoush, tabbouleh, falafel, and warm pita — no meat needed.",
          price: "19",
          image: "mangos-veg-mezze",
        },
      ],
    },
    {
      id: "sweets",
      title: "Sweets",
      note: "House-made",
      items: [
        {
          id: "baklava",
          name: "Baklava",
          desc: "Pistachio, honey, rose water — three pieces",
          bio: "Layered phyllo and pistachio soaked in honey and a whisper of rose water.",
          price: "8",
          image: "mangos-baklava",
        },
        {
          id: "knafeh",
          name: "Knafeh",
          desc: "Warm cheese, semolina, syrup, crushed pistachio",
          bio: "Warm stretchy cheese under crisp semolina, soaked in syrup and crushed pistachio.",
          price: "10",
          image: "mangos-knafeh",
        },
        {
          id: "mahalabia",
          name: "Mahalabia",
          desc: "Rose milk pudding, almond, dried rose",
          bio: "A delicate rose-scented milk pudding with almond and dried rose petals.",
          price: "7",
          image: "mangos-mahalabia",
        },
      ],
    },
  ],
};

export const findMenuItem = (variant: MenuVariant, id: string) => {
  for (const category of MENUS[variant]) {
    const item = category.items.find((it) => it.id === id);
    if (item) return { item, category };
  }
  return null;
};
