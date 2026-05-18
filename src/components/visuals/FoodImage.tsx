/*
 * Placeholder food imagery. Every photo on the grill site resolves through
 * this one component, so swapping in real Mangos photography later is a
 * single-file change: replace `placeholderSrc` with your asset path / CDN
 * lookup keyed off `seed`. Layout, sizing, and the warm grade stay intact.
 */

type Props = {
  seed: string;
  w?: number;
  h?: number;
  alt: string;
  className?: string;
  eager?: boolean;
};

const placeholderSrc = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

export function FoodImage({ seed, w = 900, h = 1100, alt, className, eager = false }: Props) {
  return (
    <img
      className={`food-img ${className ?? ""}`}
      src={placeholderSrc(seed, w, h)}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      draggable={false}
    />
  );
}
