export function Price({
  price,
  currency,
  className = "",
}: {
  price: number;
  currency: string;
  className?: string;
}) {
  return (
    <span className={`font-sans ${className}`}>
      <span className="tabular-nums">{price}</span>
      <span className="ml-1 text-[0.7em] uppercase tracking-wider opacity-70">{currency}</span>
    </span>
  );
}
