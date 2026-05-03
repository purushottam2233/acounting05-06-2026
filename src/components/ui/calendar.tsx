import * as React from "react";
import { cn } from "./utils";

export interface CalendarProps {
  mode?: "single";
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  className?: string;
}

export function Calendar({ selected, onSelect, className }: CalendarProps) {
  const value = selected ? selected.toISOString().slice(0, 10) : "";

  return (
    <input
      type="date"
      className={cn(
        "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2",
        className
      )}
      value={value}
      onChange={(event) => {
        const next = event.target.value;
        onSelect(next ? new Date(next) : undefined);
      }}
    />
  );
}
