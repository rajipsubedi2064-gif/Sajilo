export default function Spinner({ size = "md", label = "Loading..." }) {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  const sizeClass = sizes[size] || sizes.md;

  return (
    <div
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
    >
      <div
        className={`${sizeClass} animate-spin rounded-full border-stone-300 border-t-brand-600`}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
