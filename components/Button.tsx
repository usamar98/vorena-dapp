import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-[12px]",
  md: "px-5 py-2.5 text-[13px]",
  lg: "px-7 py-3 text-[14px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-green-500 text-black hover:bg-green-400 hover:scale-[1.02] active:scale-[0.99] font-semibold glow-green-sm",
  secondary:
    "bg-white/[0.04] text-white border border-white/10 hover:border-green-500/40 hover:bg-white/[0.06] hover:text-white",
  ghost:
    "text-white/70 hover:text-white hover:bg-white/[0.04]",
  danger:
    "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/15 hover:border-red-500/40",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full transition-all font-poppins font-medium tracking-tight disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        sizes[size],
        variants[variant],
        className
      )}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}
