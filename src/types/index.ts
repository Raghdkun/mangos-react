export type HookahFlavor = {
  num: string;
  name: string;
  flavors: string;
  price: string;
  glow: string;
};

export type MenuItem = {
  name: string;
  desc: string;
  price: string;
};

export type BarFood = {
  starters: MenuItem[];
  mains: MenuItem[];
};

export type CocktailKind = "martini" | "rocks" | "highball" | "coupe";

export type CocktailItem = {
  kind: CocktailKind;
  name: string;
  color: string;
  ingr: string;
  px: string;
};

export type GrillMenu = {
  mezze: MenuItem[];
  grill: MenuItem[];
  plates: MenuItem[];
  sweets: MenuItem[];
};

export type Review = {
  quote: string;
  who: string;
  meta: string;
  initial: string;
};

export type StoryFrame = {
  eyebrow: string;
  h: React.ReactNode;
  p: string;
};

export type GrillStoryFrame = {
  eyebrow: string;
  h: string;
  p: string;
};

export type TileKind =
  | "nightlife"
  | "bottles"
  | "patio"
  | "food"
  | "grill"
  | "mezze"
  | "spices"
  | "interior"
  | "cocktail"
  | "pita";

export type GalleryTile = {
  kind: TileKind;
  label: string;
  tag: string;
};
