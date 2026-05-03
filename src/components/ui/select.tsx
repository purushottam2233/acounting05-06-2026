import * as React from "react";
import { cn } from "./utils";

interface SelectContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Select({
  value,
  onValueChange,
  open,
  onOpenChange,
  children,
}: SelectProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <SelectContext.Provider
      value={{
        value,
        onValueChange,
        open: currentOpen,
        setOpen,
      }}
    >
      {children}
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  asChild,
  children,
  className,
}: {
  asChild?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const context = React.useContext(SelectContext);
  if (!context) return null;

  const handleClick = () => context.setOpen(!context.open);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (...args: any[]) => {
        handleClick();
        const childOnClick = (children.props as any).onClick;
        childOnClick?.(...args);
      },
      className: cn("w-full", className, (children.props as any).className),
    });
  }

  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900",
        className
      )}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

export function SelectContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const context = React.useContext(SelectContext);
  if (!context || !context.open) return null;

  return (
    <div className={cn("mt-1 rounded-md border border-slate-200 bg-white shadow-lg", className)}>
      {children}
    </div>
  );
}

export function SelectItem({
  value,
  children,
  onSelect,
  className,
}: {
  value: string;
  children: React.ReactNode;
  onSelect?: () => void;
  className?: string;
}) {
  const context = React.useContext(SelectContext);
  if (!context) return null;

  const handleSelect = () => {
    context.onValueChange?.(value);
    context.setOpen(false);
    onSelect?.();
  };

  return (
    <button
      type="button"
      className={cn(
        "w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100",
        className
      )}
      onClick={handleSelect}
    >
      {children}
    </button>
  );
}

export function SelectValue({
  placeholder,
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  const context = React.useContext(SelectContext);
  if (!context) return null;

  return (
    <span className={cn("block truncate", className)}>
      {context.value || placeholder}
    </span>
  );
}
