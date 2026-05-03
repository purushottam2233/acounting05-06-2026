import * as React from "react";
import { cn } from "./utils";

export interface SwitchProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, checked, onCheckedChange, onChange, ...props }, ref) => {
    return (
      <label className={cn("inline-flex items-center cursor-pointer", className)}>
        <input
          type="checkbox"
          ref={ref}
          checked={checked}
          onChange={(event) => {
            onCheckedChange?.(event.target.checked);
            onChange?.(event);
          }}
          className="sr-only"
          {...props}
        />
        <span
          className={cn(
            "relative inline-block h-6 w-11 rounded-full transition-colors",
            checked ? "bg-purple-600" : "bg-slate-300"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
              checked ? "translate-x-5" : "translate-x-0"
            )}
          />
        </span>
      </label>
    );
  }
);
Switch.displayName = "Switch";
