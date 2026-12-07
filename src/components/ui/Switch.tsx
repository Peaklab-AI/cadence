import { motion } from "framer-motion";
import { cn } from "./cn";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function Switch({ checked, onChange, label, className }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex items-center gap-2 rounded-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      {label && <span className="text-xs font-medium text-slate-500">{label}</span>}
      <span
        className={cn(
          "flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
          checked ? "bg-brand justify-end" : "bg-slate-300 justify-start",
        )}
      >
        <motion.span layout transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }} className="h-4 w-4 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}
