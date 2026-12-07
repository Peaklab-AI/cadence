import { forwardRef, useId, type TextareaHTMLAttributes } from "react";
import { cn } from "./cn";
import { FieldLabel } from "./FieldLabel";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, label, id, ...props }, ref) => {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className={cn("w-full", className)}>
      {label && <FieldLabel htmlFor={textareaId}>{label}</FieldLabel>}
      <textarea
        id={textareaId}
        ref={ref}
        className={cn(
          "block w-full resize-none rounded-control border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm transition-[border-color,box-shadow] duration-100 placeholder:text-slate-500 hover:border-slate-500 focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          props.disabled && "cursor-not-allowed bg-slate-50 text-slate-400 shadow-none hover:border-slate-300",
        )}
        {...props}
      />
    </div>
  );
});
Textarea.displayName = "Textarea";
