import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "./cn";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "outline";
  size?: "sm" | "md";
  fullWidth?: boolean;
}

export function Button({
  className,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "rounded-control font-medium tracking-tight whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-100 ease-out flex items-center justify-center gap-2 border border-transparent outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

  // Primary is ink, not the accent (as on peaklab.ai and in Solutions by
  // peakLab); the secondary "outline" is paper with a hairline.
  const variants = {
    primary: "cta-ink",
    outline: "border-slate-200 bg-white text-slate-900 shadow-sm hover:border-slate-300 hover:bg-slate-50",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-base",
  };

  return (
    <motion.button
      whileTap={disabled ? undefined : { y: 0.5 }}
      transition={{ duration: 0.12 }}
      disabled={disabled}
      className={cn(base, variants[variant], sizes[size], fullWidth && "w-full", className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
