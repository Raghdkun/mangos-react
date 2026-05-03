import type {
  BarFood,
  CocktailItem,
  GrillMenu,
  GrillStoryFrame,
  HookahFlavor,
  Review,
  StoryFrame,
} from "../types";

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

export const BAR_FOOD: BarFood = {
  starters: [
    { name: "Mangos Wings", desc: "Buffalo · BBQ · garlic parm · mango habanero", price: "14" },
    { name: "Truffle Fries", desc: "Hand-cut, parmesan, garlic aioli", price: "11" },
    { name: "Mozzarella Sticks", desc: "Marinara, basil, parmesan crust", price: "10" },
    { name: "Onion Rings", desc: "Beer-battered, smoked aioli", price: "9" },
    { name: "Fried Pickles", desc: "Buttermilk-battered, ranch", price: "9" },
    { name: "Loaded Tots", desc: "Cheddar, bacon, scallion, sour cream", price: "12" },
  ],
  mains: [
    { name: "Smash Burger", desc: "Double patty, american, special sauce, brioche", price: "17" },
    { name: "Crispy Chicken", desc: "Buttermilk-fried, slaw, pickles, hot honey", price: "16" },
    { name: "Mangos Tenders", desc: "Five-piece, choice of sauce, fries", price: "15" },
    { name: "Man vs Fries", desc: "Loaded chili-cheese tower, jalapeños, sour cream", price: "19" },
    { name: "Chicken Caesar Wrap", desc: "Crispy romaine, parmesan, garlic dressing", price: "14" },
    { name: "Beyond Burger", desc: "Plant-based, smoked gouda, caramelized onion", price: "17" },
  ],
};

export const COCKTAILS: CocktailItem[] = [
  { kind: "martini", name: "Mango Martini", color: "#ff8a3d", ingr: "Vodka · mango · lime", px: "14" },
  { kind: "rocks", name: "Smoked Old Fashioned", color: "#a0522d", ingr: "Bourbon · smoked sugar · bitters", px: "16" },
  { kind: "highball", name: "Short North Spritz", color: "#f5c451", ingr: "Aperol · prosecco · soda", px: "13" },
  { kind: "coupe", name: "Saffron Sour", color: "#e94e1b", ingr: "Whiskey · saffron · honey · lemon", px: "15" },
];

export const GRILL_MENU: GrillMenu = {
  mezze: [
    { name: "Hummus Beiruti", desc: "House-made, lemon, garlic, warm pita", price: "9" },
    { name: "Baba Ganoush", desc: "Smoked eggplant, tahini, pomegranate", price: "10" },
    { name: "Tabbouleh", desc: "Parsley, bulgur, mint, tomato, lemon", price: "9" },
    { name: "Fattoush", desc: "Crisp greens, sumac, toasted pita", price: "10" },
    { name: "Falafel", desc: "Chickpea, herbs, tahini sauce — six pieces", price: "8" },
    { name: "Stuffed Grape Leaves", desc: "Rice, herbs, lemon — six pieces", price: "11" },
  ],
  grill: [
    { name: "Lamb Shawarma", desc: "Marinated 24h, garlic toum, pickles, fries", price: "18" },
    { name: "Chicken Shawarma", desc: "Char-grilled, toum, sumac onion, pita", price: "15" },
    { name: "Beef Kafta", desc: "Hand-rolled, charcoal-grilled, tahini, parsley", price: "17" },
    { name: "Mixed Grill", desc: "Lamb · chicken · kafta, rice, salad — for two", price: "34" },
    { name: "Shish Tawook", desc: "Yogurt-marinated chicken, basmati, garlic sauce", price: "16" },
    { name: "Lamb Chops", desc: "Three chops, rosemary, charred lemon", price: "26" },
  ],
  plates: [
    { name: "Maqluba", desc: "Upside-down rice, lamb, eggplant — Sunday only", price: "22" },
    { name: "Mansaf", desc: "Lamb, jameed yogurt, almonds, saffron rice", price: "24" },
    { name: "Vegetarian Mezze", desc: "Hummus, baba, tabbouleh, falafel, pita", price: "19" },
  ],
  sweets: [
    { name: "Baklava", desc: "Pistachio, honey, rose water — three pieces", price: "8" },
    { name: "Knafeh", desc: "Warm cheese, semolina, syrup, crushed pistachio", price: "10" },
    { name: "Mahalabia", desc: "Rose milk pudding, almond, dried rose", price: "7" },
  ],
};

export const REVIEWS_DATA: Review[] = [
  {
    quote:
      "One of the best hookah spots in Columbus. The house tea? They offered a glass on the house — it was so good I had to buy a whole pot.",
    who: "Teretha L.",
    meta: "Yelp · ★★★★★",
    initial: "T",
  },
  {
    quote:
      "The patio is unmatched. Heaters in winter, fans in summer, and the LED hookahs are a whole vibe of their own.",
    who: "Marcus B.",
    meta: "Google · ★★★★★",
    initial: "M",
  },
  {
    quote:
      "Mediterranean Grill across the way is now my weekend ritual. The lamb shawarma. The toum. I can't go back.",
    who: "Layla A.",
    meta: "Instagram · ★★★★★",
    initial: "L",
  },
  {
    quote:
      "Two locations, one family. The bar for the boys, the grill for Sunday lunch with mom. Both feel like home.",
    who: "Demetri K.",
    meta: "Google · ★★★★★",
    initial: "D",
  },
];

export const STORY_FRAMES: StoryFrame[] = [
  {
    eyebrow: "Est. Short North",
    h: (
      <>
        One name. <em>Two stories.</em>
      </>
    ),
    p: "Mangos started with a question — what if a hookah lounge could feel like a dinner party? A dinner party with the best food, the best music, and a patio that's open all year.",
  },
  {
    eyebrow: "Chapter One",
    h: (
      <>
        The bar that <em>never</em> closes the patio.
      </>
    ),
    p: "21 Smith Place. LED hookahs. Cigar lounge. Buddy V's cakes at midnight. A heated patio that runs through Ohio winters. The room where your night begins — and ends.",
  },
  {
    eyebrow: "Chapter Two",
    h: (
      <>
        The grill that <em>tastes</em> like home.
      </>
    ),
    p: "Steps away, our Mediterranean kitchen serves halal mezze, charcoal-grilled meats, and the kind of slow Sunday lunches your grandmother would approve of. Same family. Different room.",
  },
  {
    eyebrow: "The Ritual",
    h: <>Mango with us.</>,
    p: "Start with mezze. Walk down the block. End the night with shisha and stars. Or skip the script — just show up. Both rooms are open.",
  },
];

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
