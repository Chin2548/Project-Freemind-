export function CocktailGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 4h16L12 14z" />
      <path d="M12 14v6" />
      <path d="M8 20h8" />
    </svg>
  );
}
