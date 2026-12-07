import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "./cn";

export interface BadgeProps extends HTMLMotionProps<"span"> {
  colorScheme?: "brand" | "success" | "warning" | "gray" | "violet";
  children: ReactNode;
}

const colorStyles: Record<NonNullable<BadgeProps["colorScheme"]>, string> = {
  // Background + ink tone pairs, the same ones Solutions by peakLab uses.
  brand: "bg-blue-100 text-blue-800 ring-blue-800/10",
  success: "bg-green-100 text-green-800 ring-green-800/10",
  warning: "bg-amber-100 text-amber-800 ring-amber-800/10",
  gray: "bg-slate-100 text-slate-700 ring-slate-700/10",
  violet: "bg-violet-100 text-violet-800 ring-violet-800/10",
};

export function Badge({ colorScheme = "gray", className, children, ...props }: BadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
        colorStyles[colorScheme],
        className,
      )}
      {...props}
    >
      {children}
    </motion.span>
  );
}
