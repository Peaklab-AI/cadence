import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "./cn";
import { FieldLabel } from "./FieldLabel";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, label, id, ...props }, ref) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn("w-full", className)}>
      {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
      <input
        id={inputId}
        ref={ref}
        className={cn(
          "block h-10 w-full rounded-control border border-slate-300 bg-white px-3 text-base text-slate-900 shadow-sm transition-[border-color,box-shadow] duration-100 placeholder:text-slate-500 hover:border-slate-500 focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          props.disabled && "cursor-not-allowed bg-slate-50 text-slate-400 shadow-none hover:border-slate-300",
        )}
        {...props}
      />
    </div>
  );
});
Input.displayName = "Input";
