export type HookahFlavor = {
  num: string;
  name: string;
  flavors: string;
  price: string;
  glow: string;
};

export type MenuItem = {
  /** URL slug — stable, used for /:variant/menu/:id */
  id: string;
  name: string;
  /** Short one-liner shown in the menu list */
  desc: string;
  /** Longer description shown on the dynamic detail page */
  bio: string;
  price: string;
  /** Placeholder image seed — resolved through FoodImage (swappable) */
  image: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
};

export type MenuVariant = "bar" | "grill";

export type CocktailKind = "martini" | "rocks" | "highball" | "coupe";

export type CocktailItem = {
  kind: CocktailKind;
  name: string;
  color: string;
  ingr: string;
  px: string;
};

export type Review = {
  quote: string;
  who: string;
  meta: string;
  initial: string;
  room: "bar" | "grill" | "both";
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

export type GrillSignatureItem = {
  name: string;
  desc: string;
  price: string;
  seed: string;
};

export type GrillPhoto = {
  seed: string;
  label: string;
};
