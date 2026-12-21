const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  outline: "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50",
  ghost: "text-slate-700 hover:bg-brand-50 hover:text-brand-700",
  light: "bg-white text-brand-900 hover:bg-cream-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizes = {
  sm: "min-h-8 rounded-lg px-3 py-1.5 text-xs",
  md: "min-h-10 rounded-lg px-4 py-2 text-sm",
  lg: "min-h-12 rounded-xl px-5 py-3 text-sm",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
