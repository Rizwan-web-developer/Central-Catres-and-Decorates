export function BrandMark({
  className = "h-16 w-auto",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <img
      src="/assets/logo.png"
      alt="Central Caterers & Decor'e"
      className={`object-contain ${className}`}
    />
  );
}
